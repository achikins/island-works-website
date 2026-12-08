import { ContactForm } from "@/components/ContactForm";
import { ServicesSwitcher } from "@/components/ServicesSwitcher";
import { SiteHeader } from "@/components/SiteHeader";
import { challenges, contactEndpoint, faqs, footerLinks, places, stages, supportWeek } from "@/lib/content";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader />

      <main id="main">
        <section className="hero" id="top">
          <div className="container hero__grid">
            <div className="hero__text">
              <h1>IT and software for NDIS providers</h1>
              <p className="lead">Secure, audit-ready systems, so your team can focus on supports.</p>
              <div className="actions">
                <a className="btn btn--primary" href="#contact">Book a consultation</a>
                <a className="btn btn--quiet" href="#how">See how we work</a>
              </div>
            </div>

            <figure
              className="hero__visual"
              data-slot="hero"
              data-kind="product"
              data-alt="A real weekly support report from Island Works, cropped to the summary and the list of work done"
            >
              <div className="entry" role="img" aria-label="Sample weekly support record for an example provider: 3.5 of 6 hours used, three jobs done and an access review booked">
                <div className="entry__head">
                  <span>Support block</span>
                  <span className="num">{supportWeek.week}</span>
                </div>
                <div className="entry__figure notebook">
                  <span className="entry__big num">{supportWeek.used}</span>
                  <span className="entry__of">{supportWeek.of}</span>
                </div>
                <ul className="entry__list">
                  {supportWeek.items.map((item) => (
                    <li key={item.title}>
                      <span>
                        <b>{item.title}</b>
                        {item.note}
                      </span>
                      <span className={`chip ${item.status === "Done" ? "chip--done" : "chip--next"}`}>{item.status}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </figure>
          </div>
        </section>

        <section className="challenges" id="challenges">
          <div className="container grid12">
            <div className="head head--side">
              <h2>Ready for your next NDIS audit?</h2>
              <p className="lead">Six things that get harder as you grow.</p>
            </div>
            <ul className="rows">
              {challenges.map((c) => (
                <li key={c.title}>
                  <h3>{c.title}</h3>
                  <p>{c.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="services" id="services">
          <div className="container">
            <div className="head">
              <h2>Office IT, house devices or software?</h2>
              <p className="lead">One team for the day-to-day and the builds.</p>
            </div>
            <ServicesSwitcher />
          </div>
        </section>

        <section className="how" id="how">
          <div className="container">
            <div className="head">
              <h2>Weekly hours, or a fixed estimate?</h2>
              <p className="lead">Ongoing support and one-off projects, kept separate.</p>
            </div>
            <div className="how__grid">
              <div className="how__models">
                <article className="how__item">
                  <h3>Weekly support block</h3>
                  <p>Hours each week for support, upkeep and small changes, sized together and reviewed as you grow.</p>
                </article>
                <article className="how__item">
                  <h3>Fixed-estimate projects</h3>
                  <p>Bigger pieces of work, scoped in writing and estimated before anything starts.</p>
                </article>
              </div>
              <figure className="sheet" data-slot="estimate" data-kind="product" data-alt="A real Island Works project estimate, with the client's details removed">
                <div className="sheet__inner" role="img" aria-label="Sample project estimate for an example provider: a rostering to payroll sync, with what is included and left out">
                  <p className="sheet__title">Project estimate</p>
                  <p className="sheet__for">Example Supports, rostering to payroll sync</p>
                  <dl className="sheet__rows">
                    <div>
                      <dt>Included</dt>
                      <dd>
                        Shifts sent to payroll nightly
                        <br />
                        Mismatches flagged for review
                        <br />A short guide for your staff
                      </dd>
                    </div>
                    <div>
                      <dt>Left out</dt>
                      <dd>Changes to the rostering app</dd>
                    </div>
                    <div>
                      <dt>Estimate</dt>
                      <dd>One fixed figure, agreed first</dd>
                    </div>
                    <div>
                      <dt>Afterwards</dt>
                      <dd>Covered by your support block</dd>
                    </div>
                  </dl>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="container">
            <div className="head">
              <h2>What happens after you call?</h2>
              <p className="lead">Four stages, and you decide at each one.</p>
            </div>
            <div className="table-wrap">
              <table className="stages">
                <thead>
                  <tr>
                    <th scope="col">Stage</th>
                    <th scope="col">What happens</th>
                    <th scope="col">What you get</th>
                  </tr>
                </thead>
                <tbody>
                  {stages.map((s) => (
                    <tr key={s.name}>
                      <th scope="row">{s.name}</th>
                      <td>{s.what}</td>
                      <td>{s.get}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container grid12">
            <h2 className="about__q">Who is Island Works?</h2>
            <p className="about__statement">A Melbourne team working with NDIS providers in four places.</p>
            <ul className="places">
              {places.map((p) => (
                <li key={p.name}>
                  <span className="places__name">{p.name}</span>
                  {p.note && <span className="places__note">{p.note}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="container grid12">
            <div className="head head--side">
              <h2>What else do providers ask?</h2>
            </div>
            <div className="faq__list">
              {faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <div className="faq__a">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="container grid12">
            <div className="contact__side">
              <h2>When can we look at your setup?</h2>
              <p className="lead">Tell us about your organisation and we’ll arrange a time.</p>
              <dl className="facts facts--tight">
                <div>
                  <dt>Email</dt>
                  <dd>
                    <span className="fill" data-fill="email">Email address to come</span>
                  </dd>
                </div>
                <div>
                  <dt>Phone</dt>
                  <dd>
                    <span className="fill" data-fill="phone">Phone number to come</span>
                  </dd>
                </div>
              </dl>
            </div>
            <ContactForm endpoint={contactEndpoint} />
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="container">
          <p className="foot__mark">Island Works</p>
          <div className="foot__row">
            <nav className="foot__links" aria-label="Footer">
              {footerLinks.map((l) => (
                <a key={l.href} href={l.href}>{l.label}</a>
              ))}
            </nav>
          </div>
          <div className="foot__legal">
            <p>© {new Date().getFullYear()} Island Works</p>
          </div>
        </div>
      </footer>
    </>
  );
}
