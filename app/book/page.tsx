import { AcuityScheduler, LocationMap } from "@/components/interactive";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/book");

export default function BookContactPage() {
  const { bookContactPage, business } = siteContent;
  const { contact, location, currentAvailability, scheduler } = business;

  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="book-page-heading">
        <div className="container page-hero__grid">
          <div data-reveal>
            <p className="eyebrow">{bookContactPage.eyebrow}</p>
            <h1 className="page-title" id="book-page-heading">
              {bookContactPage.title}
            </h1>
          </div>
          <div className="page-hero__side" data-reveal>
            <p className="lead">{bookContactPage.introduction}</p>
            <div className="cta-actions">
              <a className="button button--secondary" href={contact.emailHref}>
                <span>Email Rachel</span>
                <span className="button__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
        <span className="page-hero__index" aria-hidden="true">
          04
        </span>
      </section>

      <section className="section section--surface" aria-labelledby="scheduler-heading">
        <div className="container book-layout">
          <aside className="contact-panel" data-reveal>
            <p className="eyebrow">{bookContactPage.contactEyebrow}</p>
            <h2 style={{ marginTop: "1rem" }}>{bookContactPage.contactTitle}</h2>
            <p className="small-copy" style={{ marginTop: "1.25rem" }}>
              {bookContactPage.contactBody}
            </p>

            <dl className="contact-details">
              <div className="contact-row">
                <dt>Email</dt>
                <dd>
                  <a href={contact.emailHref}>{contact.email}</a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Text</dt>
                <dd>
                  <a href={`sms:${contact.phoneDigits}`}>{contact.phoneDisplay}</a>
                </dd>
              </div>
              <div className="contact-row">
                <dt>Studio</dt>
                <dd>
                  <address>
                    {location.venueName}
                    <br />
                    {location.streetAddress}
                    <br />
                    {location.addressLocality}, {location.addressRegion}{" "}
                    {location.postalCode}
                  </address>
                </dd>
              </div>
            </dl>

            <p className="contact-note">{bookContactPage.textPreferenceNote}</p>

            <h3
              style={{
                marginTop: "2.5rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              {bookContactPage.hoursTitle}
            </h3>
            <dl className="location-card__availability">
              {currentAvailability.map((window) => (
                <div className="availability-row" key={window.day}>
                  <dt>{window.day}</dt>
                  <dd>{window.display}</dd>
                </div>
              ))}
            </dl>
            <a
              className="text-link"
              href={location.mapsUrl}
              target="_blank"
              rel="noreferrer"
              style={{ marginTop: "1.25rem" }}
            >
              View the studio on Google Maps
            </a>
          </aside>

          <div data-reveal>
            <p className="eyebrow">{bookContactPage.schedulerEyebrow}</p>
            <h2
              className="section-title"
              id="scheduler-heading"
              style={{ marginTop: "1rem" }}
            >
              {bookContactPage.schedulerTitle}
            </h2>
            <p className="small-copy" style={{ margin: "1.25rem 0 2rem" }}>
              {bookContactPage.schedulerDescription}
            </p>
            <AcuityScheduler />
            <p className="small-copy" style={{ marginTop: "1rem" }}>
              {bookContactPage.paymentNote} If the embedded calendar is unavailable,{" "}
              <a href={scheduler.publicUrl} target="_blank" rel="noreferrer">
                open Acuity in a new tab
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section
        className="section section--stone section--compact"
        aria-labelledby="studio-map-heading"
      >
        <div className="container map-layout">
          <div className="map-layout__copy" data-reveal>
            <p className="eyebrow">{bookContactPage.mapEyebrow}</p>
            <h2
              className="section-title"
              id="studio-map-heading"
              style={{ marginTop: "1rem" }}
            >
              {bookContactPage.mapTitle}
            </h2>
            <p className="small-copy" style={{ marginTop: "1.25rem" }}>
              {bookContactPage.mapDescription}
            </p>
          </div>
          <div data-reveal>
            <LocationMap />
          </div>
        </div>
      </section>
    </main>
  );
}
