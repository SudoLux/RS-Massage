import Link from "next/link";
import { TestimonialCarousel } from "@/components/interactive";
import { SafeImage } from "@/components/safe-image";
import {
  ButtonLink,
  ContourMotif,
  FinalCta,
  LocationContactCard,
  OrganicImageFrame,
  SectionHeading,
  ServiceCard,
  SessionDurationCard,
} from "@/components/site-ui";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/");

export default function HomePage() {
  const { home, business, images, services, sessions, pillars, testimonials } =
    siteContent;

  return (
    <main id="main-content">
      <section className="hero" aria-labelledby="home-hero-heading">
        <div className="container hero__grid">
          <div className="hero__content" data-reveal>
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1 className="display" id="home-hero-heading">
              {home.hero.headline}
            </h1>
            <p className="hero__lead">{home.hero.body}</p>
            <div className="hero__actions">
              <ButtonLink href="/book">{home.hero.primaryActionLabel}</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                {home.hero.secondaryActionLabel}
              </ButtonLink>
            </div>
            <p className="trust-line">
              <span>Portland, Oregon</span>
              <span>{business.licenses[0].display}</span>
              <span>Since {business.establishedYear}</span>
            </p>
          </div>
          <div className="hero__image-wrap" data-reveal>
            <OrganicImageFrame image={images.heroPortrait} priority />
            <p className="hero__image-note">
              Licensed massage therapist · thoughtful, whole-person care
            </p>
          </div>
        </div>
      </section>

      <section className="section section--surface" aria-labelledby="intro-heading">
        <div className="container intro-grid">
          <div className="intro-grid__aside" data-reveal>
            <p className="eyebrow">{home.introduction.eyebrow}</p>
            <p className="small-copy" style={{ marginTop: "1.25rem" }}>
              Slow enough to listen. Focused enough to make the time meaningful.
            </p>
          </div>
          <div className="intro-grid__main" data-reveal>
            <h2 id="intro-heading">{home.introduction.title}</h2>
            <p>{home.introduction.body}</p>
            <Link className="text-link" href="/about">
              {home.introduction.actionLabel}
            </Link>
          </div>
        </div>
        <ContourMotif side="left" />
      </section>

      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <div id="services-heading">
            <SectionHeading
              eyebrow={home.servicesPreview.eyebrow}
              title={home.servicesPreview.title}
              body={home.servicesPreview.body}
            />
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                href={`/services#${service.id}`}
              />
            ))}
          </div>
          <div style={{ marginTop: "2rem" }} data-reveal>
            <Link className="text-link" href="/services">
              {home.servicesPreview.actionLabel}
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="sessions-heading">
        <div className="container">
          <div id="sessions-heading">
            <SectionHeading
              eyebrow={home.sessions.eyebrow}
              title={home.sessions.title}
              body={`${home.sessions.body} ${home.sessions.rateNote}`}
            />
          </div>
          <div className="duration-grid">
            {sessions.map((session) => (
              <SessionDurationCard key={session.id} session={session} />
            ))}
          </div>
          <div className="cta-actions" data-reveal>
            <ButtonLink href="/book">View Appointment Times</ButtonLink>
          </div>
        </div>
      </section>

      <section className="section section--night" aria-labelledby="pillars-heading">
        <div className="container">
          <div id="pillars-heading">
            <SectionHeading
              eyebrow={home.pillars.eyebrow}
              title={home.pillars.title}
            />
          </div>
          <ol className="pillars">
            {pillars.map((pillar, index) => (
              <li className="pillar" key={pillar.id} data-reveal>
                <span className="pillar__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section section--surface"
        aria-labelledby="testimonials-heading"
      >
        <div className="container testimonial-shell">
          <div data-reveal>
            <p className="eyebrow">{home.testimonials.eyebrow}</p>
            <h2
              className="section-title"
              id="testimonials-heading"
              style={{ marginTop: "1rem" }}
            >
              {home.testimonials.title}
            </h2>
          </div>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      <section className="section" aria-labelledby="location-heading">
        <div className="container location-grid">
          <figure className="location-image" data-reveal>
            <SafeImage
              image={images.studio}
              sizes="(max-width: 992px) 90vw, 52vw"
            />
          </figure>
          <div id="location-heading">
            <p className="eyebrow" style={{ marginBottom: "1.25rem" }}>
              {home.location.eyebrow}
            </p>
            <LocationContactCard />
          </div>
        </div>
      </section>

      <FinalCta content={home.finalCta} />
    </main>
  );
}
