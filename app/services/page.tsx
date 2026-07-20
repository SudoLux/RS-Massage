import { ButtonLink, FinalCta, SectionHeading, SessionDurationCard } from "@/components/site-ui";
import { SafeImage } from "@/components/safe-image";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/services");

export default function ServicesPage() {
  const { servicesPage, services, sessions, images } = siteContent;

  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="services-page-heading">
        <div className="container page-hero__grid">
          <div data-reveal>
            <p className="eyebrow">{servicesPage.eyebrow}</p>
            <h1 className="page-title" id="services-page-heading">
              {servicesPage.title}
            </h1>
          </div>
          <div className="page-hero__side" data-reveal>
            <p className="lead">{servicesPage.introduction}</p>
            <div className="cta-actions">
              <ButtonLink href="/book">Book a Session</ButtonLink>
            </div>
          </div>
        </div>
        <span className="page-hero__index" aria-hidden="true">
          01
        </span>
      </section>

      <section className="section" aria-labelledby="services-list-heading">
        <div className="container editorial-grid">
          <aside className="editorial-grid__aside" data-reveal>
            <div className="editorial-grid__aside-inner">
              <p className="eyebrow">How booking works</p>
              <h2
                className="section-title"
                id="services-list-heading"
                style={{ marginTop: "1rem", fontSize: "clamp(2.2rem, 3.6vw, 3.5rem)" }}
              >
                One appointment. A considered mix of techniques.
              </h2>
              <p className="small-copy" style={{ marginTop: "1.25rem" }}>
                {servicesPage.bookingNote}
              </p>
            </div>
          </aside>
          <div className="editorial-grid__body">
            {services.map((service, index) => (
              <article className="editorial-block" id={service.id} key={service.id} data-reveal>
                <span className="editorial-block__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="eyebrow">{service.eyebrow}</p>
                  <h2 style={{ marginTop: "0.8rem" }}>{service.name}</h2>
                  <p>{service.description}</p>
                  <ul className="technique-list" aria-label={`${service.name} techniques`}>
                    {service.techniques.map((technique) => (
                      <li key={technique}>{technique}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="service-rates-heading">
        <div className="container">
          <div id="service-rates-heading">
            <SectionHeading
              eyebrow="Session lengths & rates"
              title="Choose the time. Shape the session together."
              body="Rates are based on duration, not modality. New and returning clients can choose any of these session lengths. Rates shown are current as of December 2025."
            />
          </div>
          <div className="duration-grid">
            {sessions.map((session) => (
              <SessionDurationCard session={session} key={session.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="approach-heading">
        <div className="container">
          <SectionHeading
            eyebrow="During your appointment"
            title={servicesPage.approachTitle}
            body={servicesPage.approachBody.join(" ")}
          />
          <ol className="process-grid" id="approach-heading">
            <li className="process-card" data-reveal>
              <span className="process-card__index">01 · Arrive</span>
              <h3>Begin with a conversation.</h3>
              <p>
                Share what is bringing you in, how your body feels, and what would make the session useful today.
              </p>
            </li>
            <li className="process-card" data-reveal>
              <span className="process-card__index">02 · Settle</span>
              <h3>Move at an intentional pace.</h3>
              <p>
                Rachel adjusts pressure, positioning, and technique while keeping communication open and unhurried.
              </p>
            </li>
            <li className="process-card" data-reveal>
              <span className="process-card__index">03 · Integrate</span>
              <h3>Leave with space to notice.</h3>
              <p>
                Your session closes with a moment to reconnect, ask questions, and consider supportive next steps.
              </p>
            </li>
          </ol>
        </div>
      </section>

      <figure className="photo-band">
        <SafeImage
          image={images.treatment}
          fill
          sizes="100vw"
        />
        <figcaption className="photo-band__caption">
          Pressure, pace, and technique are always adjusted through communication and consent.
        </figcaption>
      </figure>

      <FinalCta content={servicesPage.finalCta} secondaryHref="/faqs-policies" />
    </main>
  );
}
