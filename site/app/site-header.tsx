// Top bar shared by every page. On the home page the links jump to sections;
// on other pages they go back to those sections on the home page.
export default function SiteHeader({ home = false }: { home?: boolean }) {
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <a href={home ? '#top' : '/'} className="font-display text-2xl leading-none text-ink">
        souptik.me
      </a>
      <nav aria-label="Sections" className="flex flex-wrap gap-x-5 gap-y-1 text-[17px] font-semibold">
        <a className="u" href={to('made')}>things I made</a>
        <a className="u" href={to('events')}>events</a>
        <a className="u" href={to('about')}>about</a>
        <a className="u" href={to('contact')}>contact</a>
      </nav>
    </header>
  );
}
