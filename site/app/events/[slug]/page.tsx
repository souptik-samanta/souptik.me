import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { events } from '../../data';

const mono = 'font-mono text-[13px] tracking-tight';

const withPage = events.filter((e) => e.slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return withPage.map((e) => ({ slug: e.slug! }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = withPage.find((x) => x.slug === slug);
  if (!e) return {};
  const title = `${e.title} | Souptik Samanta`;
  const cover = e.img[0];
  return {
    title,
    description: e.summary,
    alternates: { canonical: `/events/${slug}` },
    openGraph: { title, description: e.summary, url: `/events/${slug}`, images: cover ? [cover.src] : undefined },
    twitter: { card: 'summary_large_image', title, description: e.summary, images: cover ? [cover.src] : undefined },
  };
}

function Caption({ im }: { im: { caption: string; captionLink?: { text: string; href: string } } }) {
  const l = im.captionLink;
  if (!l || !im.caption.includes(l.text)) return <>{im.caption}</>;
  const [before, after] = im.caption.split(l.text);
  return (
    <>
      {before}
      <a className="u" href={l.href} target="_blank" rel="noreferrer">{l.text}</a>
      {after}
    </>
  );
}

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = withPage.find((x) => x.slug === slug);
  if (!e) notFound();

  return (
    <div className="mx-auto max-w-4xl px-6 pb-10 pt-8 sm:px-10">
      <header className={`${mono} flex items-center justify-between`}>
        <a href="/" className="font-bold">souptik.me</a>
        <a className="u" href="/#events">&larr; all events</a>
      </header>

      <main className="mt-16">
        <p className={`${mono} text-rust`}>{e.kind}</p>
        <h1 className="mt-2 text-5xl font-medium leading-none tracking-tight sm:text-6xl">{e.title}</h1>
        <p className={`${mono} mt-4 text-mute`}>
          {e.where} &middot; {e.date}
        </p>
        <p className={`${mono} mt-1 text-mute`}>
          {e.role}, with {e.with}
        </p>

        <div className="mt-8 max-w-2xl space-y-4">
          {e.desc.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        {e.schedule && (
          <>
            <h2 className={`${mono} mb-3 mt-14 uppercase tracking-[0.18em]`}>The day</h2>
            <dl className="max-w-2xl border-t-2 border-ink">
              {e.schedule.map((row) => (
                <div key={row.time} className="grid gap-1 border-b border-ink/25 py-3 sm:grid-cols-[9rem_1fr]">
                  <dt className={`${mono} text-mute`}>{row.time}</dt>
                  <dd>{row.what}</dd>
                </div>
              ))}
            </dl>
          </>
        )}

        {e.link && (
          <p className={`${mono} mt-8`}>
            <a className="u" href={e.link.href} target="_blank" rel="noreferrer">{e.link.label.toLowerCase()}</a>
          </p>
        )}

        {e.img.length > 0 && (
          <>
            <h2 className={`${mono} mb-6 mt-14 uppercase tracking-[0.18em]`}>Photos</h2>
            <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {e.img.map((im, j) => (
                <figure key={im.src}>
                  <Image
                    src={im.src}
                    alt={im.alt}
                    width={im.w}
                    height={im.h}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                    className="w-full border-2 border-ink bg-white"
                  />
                  <figcaption className={`${mono} mt-2 text-mute`}>Fig. {j + 1} &mdash; <Caption im={im} /></figcaption>
                </figure>
              ))}
            </div>
          </>
        )}
      </main>

      <footer className={`${mono} mt-24 flex flex-wrap justify-between gap-2 border-t border-ink/25 pt-4 text-mute`}>
        <a className="u" href="/">&larr; back to souptik.me</a>
        <span>Made in Kolkata. Soldered by hand.</span>
      </footer>
    </div>
  );
}
