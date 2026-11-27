import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '../../site-header';
import { events } from '../../data';
import PhotoGraph from './photo-graph';

const withPage = events.filter((e) => e.slug);

// Schedule rows get the same jumper-wire colours as the photo graph.
const DOTS = ['bg-red', 'bg-yellow', 'bg-blue', 'bg-green', 'bg-orange'];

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

export default async function EventPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = withPage.find((x) => x.slug === slug);
  if (!e) notFound();

  return (
    <div className="mx-auto max-w-5xl px-5 pb-12 pt-7 sm:px-10">
      <SiteHeader />

      <main className="pt-16 sm:pt-20">
        <h1 className="die-cut text-[clamp(3.2rem,11vw,7.5rem)] leading-[0.9] text-ink">{e.title}</h1>
        <p className="mt-6 text-lg">
          <span className="inline-block -rotate-1 rounded-md bg-ink px-2 py-0.5 font-semibold text-white">{e.date}</span>{' '}
          {e.kind} in {e.where}
        </p>
        <p className="mt-2 text-muted">
          {e.role}, with {e.with}.
        </p>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.3fr_1fr]">
          <div className="max-w-[62ch] space-y-4">
            {e.desc.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {e.link && (
              <p className="pt-2 font-semibold">
                <a className="u" href={e.link.href} target="_blank" rel="noreferrer">
                  {e.link.label}
                </a>
              </p>
            )}
          </div>

          {e.schedule && (
            <section aria-labelledby="the-day" className="sticker h-fit rotate-1 p-6">
              <h2 id="the-day" className="font-display text-3xl">
                How the day went
              </h2>
              <ol className="mt-4 space-y-3">
                {e.schedule.map((row, i) => (
                  <li key={row.time} className="grid grid-cols-[auto_1fr] gap-x-3">
                    <span aria-hidden="true" className={`mt-[7px] size-3 rounded-full ${DOTS[i % DOTS.length]}`} />
                    <span>
                      <span className="block text-[15px] font-semibold text-muted">{row.time}</span>
                      {row.what}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </div>

        {e.img.length > 0 && (
          <section aria-labelledby="photos" className="mt-24">
            <h2 id="photos" className="die-cut mb-6 text-5xl leading-none sm:text-6xl">
              Photos
            </h2>
            <PhotoGraph photos={e.img} />
          </section>
        )}
      </main>

      <footer className="mt-28 flex flex-wrap justify-between gap-2 border-t-2 border-dashed border-hole pt-5 text-[15px] text-muted">
        <a className="u" href="/">Back to souptik.me</a>
        <span>&copy; {new Date().getFullYear()} Souptik Samanta</span>
      </footer>
    </div>
  );
}
