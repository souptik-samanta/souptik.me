'use client';

import { useState } from 'react';
import Image from 'next/image';
import SiteHeader from './site-header';
import { categories, events, featured, projects, skillGroups, testimonials, type Category, type Project } from './data';

// Each category gets one Hack Club colour, used for its tag and filter button.
const catColor: Record<Category, string> = {
  PCB: 'bg-green text-ink',
  '3D / Mechanical': 'bg-orange text-ink',
  Firmware: 'bg-blue text-white',
  Software: 'bg-yellow text-ink',
  AI: 'bg-red text-white',
};

// Small, fixed tilts so stickers look stuck on by hand (not random per render).
const tilt = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];

function Tag({ children, className = 'bg-ink text-white' }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-block rounded-md px-2 py-0.5 text-[14px] font-semibold leading-6 ${className}`}>{children}</span>;
}

function Links({ p }: { p: Project }) {
  return (
    <span className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
      <a className="u" href={p.repo} target="_blank" rel="noreferrer">Source on GitHub</a>
      {p.link && (
        <a className="u" href={p.link.href} target="_blank" rel="noreferrer">
          {p.link.label}
        </a>
      )}
    </span>
  );
}

function SectionTitle({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="die-cut mb-10 mt-28 text-5xl leading-none text-ink sm:text-6xl">
      {children}
    </h2>
  );
}

const Portfolio = ({ liveStars, repoCount }: { liveStars: Record<string, number>; repoCount: number | null }) => {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');

  const withStars = (p: Project): Project => {
    const name = p.repo.split('/').pop() ?? '';
    return { ...p, stars: liveStars[name] ?? p.stars };
  };
  const shown = (filter === 'All' ? projects : projects.filter((p) => p.category === filter)).map(withStars);

  return (
    <div className="mx-auto max-w-5xl px-5 pb-12 pt-7 sm:px-10">
      <SiteHeader home />

      <main>
        <section id="top" className="relative pb-4 pt-20 sm:pt-28">
          <h1 className="die-cut text-[clamp(3.6rem,13vw,9.5rem)] leading-[0.86] text-ink">
            Souptik
            <br />
            Samanta
          </h1>

          {/* Facts as round stickers slapped next to the name. */}
          <ul className="mt-8 flex flex-wrap gap-3 sm:absolute sm:right-0 sm:top-28 sm:mt-0 sm:w-56 sm:flex-col sm:items-end">
            <li className="-rotate-6 rounded-full bg-red px-5 py-2 font-display text-xl text-white shadow-md">17 years old</li>
            <li className="rotate-3 rounded-full bg-yellow px-5 py-2 font-display text-xl text-ink shadow-md">Kolkata, India</li>
            <li className="-rotate-2 rounded-full bg-blue px-5 py-2 font-display text-xl text-white shadow-md">Hack Clubber</li>
          </ul>

          <p className="mt-10 max-w-[34ch] text-[26px] font-medium leading-snug sm:text-[30px]">
            I design circuit boards, build 3D printers and write the firmware that runs on them.
          </p>
          <p className="mt-4 max-w-[60ch] text-muted">
            Started with HTML at eleven. These days most things I make end up on a soldering station.
          </p>
          <p className="mt-8 flex flex-wrap gap-3 font-semibold">
            <a className="sticker -rotate-1 px-4 py-2 hover:bg-yellow" href="https://github.com/souptik-samanta">GitHub</a>
            <a className="sticker rotate-1 px-4 py-2 hover:bg-yellow" href="https://www.instagram.com/souptik.me">Instagram</a>
            <a className="sticker -rotate-1 px-4 py-2 hover:bg-yellow" href="mailto:me@souptik.me">me@souptik.me</a>
          </p>
        </section>

        <section aria-labelledby="made">
          <SectionTitle id="made">Things I made</SectionTitle>

          <div className="space-y-20">
            {featured.map(withStars).map((p, i) => (
              <article key={p.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
                <div className={`${i % 2 ? 'md:order-2' : ''}`}>
                  {p.img ? (
                    <figure className={`taped ${tilt[i % tilt.length]}`}>
                      <Image
                        src={p.img.src}
                        alt={p.img.alt}
                        width={p.img.w}
                        height={p.img.h}
                        sizes="(min-width: 768px) 460px, 100vw"
                        className="w-full rounded-sm"
                      />
                      <figcaption className="px-1 pt-2 text-[15px] text-muted">{p.img.caption}</figcaption>
                    </figure>
                  ) : (
                    <div className={`sticker ${tilt[i % tilt.length]} grid aspect-[4/3] place-items-center bg-orange p-8 text-center`}>
                      <p className="font-display text-4xl leading-tight text-ink">
                        310 × 310 × 380 mm
                        <span className="mt-2 block font-sans text-lg font-semibold">of build volume, designed from scratch</span>
                      </p>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="font-display text-4xl leading-none sm:text-5xl">{p.title}</h3>
                  <p className="mt-4 flex flex-wrap gap-2">
                    <Tag className={catColor[p.category]}>{p.category}</Tag>
                    {p.tech.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </p>
                  <p className="mt-4 max-w-[60ch]">{p.desc}</p>
                  <p className="mt-3 text-[16px] text-muted">
                    Built in {p.year}
                    {p.stars ? `, ${p.stars} stars on GitHub` : ''}
                  </p>
                  <div className="mt-4">
                    <Links p={p} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mb-6 mt-24 flex flex-wrap items-end justify-between gap-4">
            <h3 className="font-display text-3xl">Smaller things</h3>
            <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
              {categories.map((c) => {
                const on = filter === c;
                const colour = c === 'All' ? 'bg-ink text-white' : catColor[c];
                return (
                  <button
                    key={c}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setFilter(c)}
                    className={`rounded-full border-2 border-ink px-3 py-1 text-[15px] font-semibold transition-transform ${
                      on ? `${colour} -rotate-2` : 'bg-white text-ink hover:-rotate-1'
                    }`}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="gap-5 sm:columns-2">
            {shown.map((p) => (
              <li key={p.title} className="sticker mb-5 flex break-inside-avoid flex-col overflow-hidden">
                {p.img && (
                  <Image
                    src={p.img.src}
                    alt={p.img.alt}
                    width={p.img.w}
                    height={p.img.h}
                    sizes="(min-width: 640px) 440px, 100vw"
                    className="h-40 w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-2xl leading-tight">{p.title}</h4>
                    <Tag className={`${catColor[p.category]} shrink-0`}>{p.category}</Tag>
                  </div>
                  <p className="mt-2 text-[16px]">{p.desc}</p>
                  <p className="mt-2 text-[15px] text-muted">
                    {p.tech.join(', ')}. {p.year}.
                  </p>
                  <div className="pt-3 text-[16px]">
                    <Links p={p} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            Plus {repoCount ? `${repoCount}+` : 'a lot of'} repos of half-finished experiments{' '}
            <a className="u font-semibold" href="https://github.com/souptik-samanta?tab=repositories">on GitHub</a>.
          </p>
        </section>

        <section aria-labelledby="events">
          <SectionTitle id="events">Events I ran</SectionTitle>
          <div className="space-y-16">
            {events.map((e) => (
              <article key={e.title} className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
                <div>
                  <h3 className="font-display text-4xl leading-none sm:text-5xl">{e.title}</h3>
                  <p className="mt-3 text-muted">
                    {e.kind}, {e.where}, {e.date}.
                    <br />
                    {e.role}, with {e.with}.
                  </p>
                  {e.slug ? (
                    <>
                      <p className="mt-4 max-w-[60ch]">{e.summary}</p>
                      <a
                        className="sticker mt-6 inline-block -rotate-1 bg-yellow px-5 py-3 font-display text-xl hover:rotate-0"
                        href={`/events/${e.slug}`}
                      >
                        See the whole day ({e.img.length} photos)
                      </a>
                    </>
                  ) : (
                    <>
                      <div className="mt-4 max-w-[60ch] space-y-4">
                        {e.desc.map((d) => (
                          <p key={d}>{d}</p>
                        ))}
                      </div>
                      {e.link && (
                        <p className="mt-4 font-semibold">
                          <a className="u" href={e.link.href} target="_blank" rel="noreferrer">{e.link.label}</a>
                        </p>
                      )}
                    </>
                  )}
                </div>

                {e.slug && e.img.length > 0 && (
                  // A small fanned stack of photos that leads to the event page.
                  <a href={`/events/${e.slug}`} className="relative block h-[300px] sm:h-[360px]" aria-label={`Photos from ${e.title}`}>
                    {(e.stack ? e.stack.map((src) => e.img.find((im) => im.src === src)!).filter(Boolean) : e.img.slice(0, 3)).map((im, k) => (
                      <span
                        key={im.src}
                        className={`taped absolute w-[62%] ${
                          ['left-0 top-8 -rotate-6', 'left-[19%] top-0 rotate-2', 'right-0 top-16 rotate-6'][k]
                        }`}
                      >
                        <Image src={im.src} alt={im.alt} width={im.w} height={im.h} sizes="320px" className="w-full rounded-sm" />
                      </span>
                    ))}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="about">
          <SectionTitle id="about">About me</SectionTitle>
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="max-w-[62ch] space-y-5">
              <p>
                I&rsquo;m 17 and live in Kolkata. Six years ago I made my first web page; now most of what I make ends
                up on a soldering station. I designed the 3D printer on this page, Chaos Compiler, myself, and it still
                surprises me that it prints.
              </p>
              <p>
                A lot of my projects come through{' '}
                <a className="u font-semibold" href="https://hackclub.com">Hack Club</a>, where I&rsquo;ve built for
                Infill, OnBoard and Blueprint, and where I review other teenagers&rsquo; projects as a volunteer.
              </p>
              <p>
                Lately I&rsquo;m into small, low-power boards (STM32, LoRa) and low-level code. Next I want to get
                properly into machine learning and security.
              </p>
            </div>
            <blockquote className="h-fit rotate-2 bg-yellow p-6 font-display text-2xl leading-snug shadow-[0_14px_22px_-14px_rgb(31_45_61/0.55)]">
              A good world is where learning is available to all, no matter what their age, gender, creed or race is.
            </blockquote>
          </div>

          <h3 className="mb-4 mt-16 font-display text-3xl">What I use</h3>
          <dl className="grid gap-5 sm:grid-cols-2">
            {skillGroups.map((g) => (
              <div key={g.name} className="sticker p-5">
                <dt className="font-display text-xl">{g.name}</dt>
                <dd className="mt-1 text-[16px]">{g.items.join(', ')}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mb-4 mt-16 font-display text-3xl">What people said</h3>
          <div className="grid gap-6 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <figure key={t.name} className={`sticker p-6 ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
                <blockquote className="text-[19px]">&ldquo;{t.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-[16px] text-muted">
                  {t.name}, {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact">
          <SectionTitle id="contact">Say hi</SectionTitle>
          <p className="max-w-[40ch] text-[24px] leading-snug">
            Want to talk about a board, a printer, or something you&rsquo;re building? Email me.
          </p>
          <a
            href="mailto:me@souptik.me"
            className="sticker mt-6 inline-block rotate-1 bg-red px-6 py-4 font-display text-3xl text-white hover:-rotate-1 sm:text-4xl"
          >
            me@souptik.me
          </a>
        </section>
      </main>

      <footer className="mt-28 flex flex-wrap justify-between gap-2 border-t-2 border-dashed border-hole pt-5 text-[15px] text-muted">
        <span>&copy; {new Date().getFullYear()} Souptik Samanta</span>
        <span>Built and soldered in Kolkata</span>
      </footer>
    </div>
  );
};

export default Portfolio;
