'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';

export type GraphPhoto = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
  captionLink?: { text: string; href: string };
};

// Jumper-wire colours for the edges.
const WIRES = ['#ec3750', '#f1c40f', '#338eda', '#33d6a6', '#ff8c37'];

export function Caption({ im }: { im: GraphPhoto }) {
  const l = im.captionLink;
  if (!l || !im.caption.includes(l.text)) return <>{im.caption}</>;
  const [before, after] = im.caption.split(l.text);
  return (
    <>
      {before}
      <a className="u" href={l.href} target="_blank" rel="noreferrer">
        {l.text}
      </a>
      {after}
    </>
  );
}

type Node = { x: number; y: number; vx: number; vy: number; w: number; h: number; rot: number; phase: number };

/*
  Photos float as nodes joined by wires. A tiny physics loop:
  - wires pull linked photos toward a rest length,
  - photos push each other apart,
  - a weak pull keeps everything near the middle,
  - each photo drifts slowly on its own sine wave (skipped for reduced motion).
  Drag a photo to move it; click (without dragging) to open it big.
*/
export default function PhotoGraph({ photos }: { photos: GraphPhoto[] }) {
  const [view, setView] = useState<'graph' | 'grid'>('graph');
  const [open, setOpen] = useState<number | null>(null);

  const boxRef = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<(HTMLButtonElement | null)[]>([]);
  const wireEls = useRef<(SVGPathElement | null)[]>([]);
  const nodes = useRef<Node[]>([]);
  const drag = useRef<{ i: number; dx: number; dy: number; sx: number; sy: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const lastFocus = useRef<HTMLElement | null>(null);

  const n = photos.length;
  // Each photo is wired to the next one (the day in order), plus some longer cross wires.
  const edges = useMemo(() => {
    const e: [number, number][] = [];
    for (let i = 0; i < n - 1; i++) e.push([i, i + 1]);
    for (let i = 0; i + 4 < n; i += 3) e.push([i, i + 4]);
    return e;
  }, [n]);

  useEffect(() => {
    if (view !== 'graph') return;
    const box = boxRef.current;
    if (!box) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = box.clientWidth;
    let H = box.clientHeight;
    const small = W < 640;
    const base = small ? 92 : 150;
    const rest = small ? 110 : 190;

    nodes.current = photos.map((p, i) => {
      const w = p.w >= p.h ? base : base * 0.78;
      const h = (w * p.h) / p.w;
      const a = i * 2.4;
      const r = Math.min(W, H) * 0.08 + i * (small ? 7 : 12);
      return { x: W / 2 + Math.cos(a) * r, y: H / 2 + Math.sin(a) * r * 0.8, vx: 0, vy: 0, w, h, rot: ((i * 37) % 9) - 4, phase: i * 1.7 };
    });
    nodes.current.forEach((nd, i) => {
      const el = nodeEls.current[i];
      if (el) el.style.width = `${nd.w}px`;
    });

    const step = (t: number) => {
      const ns = nodes.current;
      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const a = ns[i];
          const b = ns[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.max(Math.hypot(dx, dy), 1);
          const min = (a.w + b.w) / 2 + (small ? 6 : 14);
          let f = (small ? 2500 : 7000) / (d * d);
          if (d < min) f += (min - d) * 0.06;
          const fx = (dx / d) * f;
          const fy = (dy / d) * f;
          a.vx -= fx;
          a.vy -= fy;
          b.vx += fx;
          b.vy += fy;
        }
      }
      for (const [i, j] of edges) {
        const a = ns[i];
        const b = ns[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const d = Math.max(Math.hypot(dx, dy), 1);
        const f = (d - rest) * 0.004;
        a.vx += (dx / d) * f;
        a.vy += (dy / d) * f;
        b.vx -= (dx / d) * f;
        b.vy -= (dy / d) * f;
      }
      ns.forEach((nd, i) => {
        if (drag.current?.i === i) {
          nd.vx = 0;
          nd.vy = 0;
          return;
        }
        nd.vx += (W / 2 - nd.x) * 0.0008;
        nd.vy += (H / 2 - nd.y) * 0.0014;
        if (!reduce) {
          nd.vx += Math.sin(t * 0.0005 + nd.phase) * 0.025;
          nd.vy += Math.cos(t * 0.0004 + nd.phase * 1.3) * 0.025;
        }
        nd.vx *= 0.86;
        nd.vy *= 0.86;
        nd.x = Math.min(W - nd.w / 2 - 6, Math.max(nd.w / 2 + 6, nd.x + nd.vx));
        nd.y = Math.min(H - nd.h / 2 - 6, Math.max(nd.h / 2 + 6, nd.y + nd.vy));
      });
    };

    const paint = () => {
      const ns = nodes.current;
      ns.forEach((nd, i) => {
        const el = nodeEls.current[i];
        if (el) el.style.transform = `translate(${nd.x - nd.w / 2}px, ${nd.y - nd.h / 2}px) rotate(${nd.rot}deg)`;
      });
      edges.forEach(([i, j], k) => {
        const el = wireEls.current[k];
        if (!el) return;
        const a = ns[i];
        const b = ns[j];
        const d = Math.hypot(b.x - a.x, b.y - a.y);
        // Wires sag a little, like real jumper wires.
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 + d * 0.12;
        el.setAttribute('d', `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`);
      });
    };

    // Settle the layout before the first paint so it doesn't start as a clump.
    for (let k = 0; k < 220; k++) step(k * 16);
    paint();

    let raf = 0;
    const loop = (t: number) => {
      step(t);
      paint();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => {
      W = box.clientWidth;
      H = box.clientHeight;
    });
    ro.observe(box);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [view, photos, edges]);

  const local = (e: React.PointerEvent) => {
    const r = boxRef.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (i: number) => (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    const p = local(e);
    const nd = nodes.current[i];
    drag.current = { i, dx: nd.x - p.x, dy: nd.y - p.y, sx: e.clientX, sy: e.clientY, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d) return;
    if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 5) d.moved = true;
    const p = local(e);
    const nd = nodes.current[d.i];
    nd.x = p.x + d.dx;
    nd.y = p.y + d.dy;
  };
  const onUp = () => {
    if (drag.current?.moved) suppressClick.current = true;
    drag.current = null;
  };

  const openAt = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastFocus.current?.focus();
  }, []);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted">
          {view === 'graph' ? 'Drag the photos around. Click one to see it big.' : 'Click a photo to see it big.'}
        </p>
        <div role="group" aria-label="Photo layout" className="flex gap-2">
          {(['graph', 'grid'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`rounded-full border-2 border-ink px-3 py-1 text-[15px] font-semibold ${
                view === v ? 'bg-ink text-white' : 'bg-white text-ink'
              }`}
            >
              {v === 'graph' ? 'Floating' : 'Grid'}
            </button>
          ))}
        </div>
      </div>

      {view === 'graph' ? (
        <div
          ref={boxRef}
          className="sticker relative h-[760px] w-full overflow-hidden bg-[#fbfcfd] sm:h-[820px]"
          style={{ backgroundImage: 'radial-gradient(#dfe6ee 1.4px, transparent 1.7px)', backgroundSize: '18px 18px' }}
        >
          <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            {edges.map(([i, j], k) => (
              <path
                key={`${i}-${j}`}
                ref={(el) => {
                  wireEls.current[k] = el;
                }}
                fill="none"
                stroke={WIRES[k % WIRES.length]}
                strokeWidth={4}
                strokeLinecap="round"
                opacity={0.85}
              />
            ))}
          </svg>
          {photos.map((p, i) => (
            <button
              key={p.src}
              ref={(el) => {
                nodeEls.current[i] = el;
              }}
              type="button"
              aria-label={`Open photo: ${p.caption}`}
              onPointerDown={onDown(i)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              onClick={() => {
                if (suppressClick.current) {
                  suppressClick.current = false;
                  return;
                }
                openAt(i);
              }}
              className="absolute left-0 top-0 cursor-grab touch-none select-none rounded-[3px] bg-white p-[5px] shadow-[0_0_0_1px_rgb(31_45_61/0.15),0_10px_16px_-8px_rgb(31_45_61/0.5)] will-change-transform active:cursor-grabbing"
              style={{ width: 120 }}
            >
              <Image
                src={p.src}
                alt=""
                width={p.w}
                height={p.h}
                sizes="170px"
                draggable={false}
                className="pointer-events-none w-full rounded-[2px]"
              />
            </button>
          ))}
        </div>
      ) : (
        <ul className="columns-2 gap-5 sm:columns-3">
          {photos.map((p, i) => (
            <li key={p.src} className="mb-5 break-inside-avoid">
              <button type="button" onClick={() => openAt(i)} className="taped block w-full text-left" aria-label={`Open photo: ${p.caption}`}>
                <Image src={p.src} alt="" width={p.w} height={p.h} sizes="(min-width: 640px) 320px, 50vw" className="w-full rounded-sm" />
                <span className="block px-1 pt-2 text-[15px] text-muted">{p.caption}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open !== null && <Lightbox photos={photos} index={open} setIndex={setOpen} onClose={close} />}
    </div>
  );
}

function Lightbox({
  photos,
  index,
  setIndex,
  onClose,
}: {
  photos: GraphPhoto[];
  index: number;
  setIndex: (i: number) => void;
  onClose: () => void;
}) {
  const closeBtn = useRef<HTMLButtonElement>(null);
  const p = photos[index];
  const go = useCallback((d: number) => setIndex((index + d + photos.length) % photos.length), [index, photos.length, setIndex]);

  useEffect(() => {
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [go, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={p.caption}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink/90 p-4 sm:p-8"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <figure className="flex max-h-full max-w-5xl flex-col items-center">
        <div className="rounded bg-white p-2">
          <Image
            key={p.src}
            src={p.src}
            alt={p.alt}
            width={p.w}
            height={p.h}
            sizes="(min-width: 1024px) 1000px, 95vw"
            className="h-auto max-h-[72vh] w-auto rounded-sm object-contain"
          />
        </div>
        <figcaption className="mt-4 max-w-[60ch] text-center text-lg text-white">
          <Caption im={p} />
          <span className="mt-1 block text-[15px] text-white/70">
            {index + 1} of {photos.length}
          </span>
        </figcaption>
      </figure>
      <div className="mt-4 flex gap-3">
        <button type="button" onClick={() => go(-1)} className="rounded-full bg-white px-4 py-2 font-semibold text-ink">
          Previous
        </button>
        <button type="button" onClick={() => go(1)} className="rounded-full bg-white px-4 py-2 font-semibold text-ink">
          Next
        </button>
        <button ref={closeBtn} type="button" onClick={onClose} className="rounded-full bg-yellow px-4 py-2 font-semibold text-ink">
          Close
        </button>
      </div>
    </div>
  );
}
