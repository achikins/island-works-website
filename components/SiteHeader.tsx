import { allSections, navEnd, navStart } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="mast">
      <div className="container mast__bar">
        <nav className="mast__links mast__links--start" aria-label="Sections">
          {navStart.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="wordmark" href="#top" aria-label="Island Works, home">Island Works</a>
        <div className="mast__end">
          <nav className="mast__links" aria-label="More">
            {navEnd.map((l) => (
              <a key={l.href} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <a className="btn btn--quiet mast__cta" href="#contact">Book a consultation</a>
          <details className="menu">
            <summary className="btn btn--quiet">Menu</summary>
            <nav className="menu__panel" aria-label="All sections">
              {allSections.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
