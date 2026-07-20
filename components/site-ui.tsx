import Link from "next/link";
import { SafeImage } from "@/components/safe-image";
import type {
  FinalCtaContent,
  ImageAsset,
  Service,
  SessionDuration,
} from "@/content/site";
import { siteContent } from "@/content/site";

type ButtonVariant = "primary" | "secondary" | "light" | "ghost-light";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  ariaLabel?: string;
  external?: boolean;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  ariaLabel,
  external = false,
  className = "",
}: ButtonLinkProps) {
  const classes = `button button--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      <span className="button__arrow" aria-hidden="true">
        {external ? "↗" : "→"}
      </span>
    </>
  );

  if (external) {
    return (
      <a
        className={classes}
        href={href}
        aria-label={ariaLabel}
        target="_blank"
        rel="noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={classes} href={href} aria-label={ariaLabel}>
      {content}
    </Link>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  body?: string;
  headingLevel?: 2 | 3;
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  headingLevel = 2,
}: SectionHeadingProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3";

  return (
    <div className="section-heading" data-reveal>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <Heading className="section-title section-heading__title">
          {title}
        </Heading>
      </div>
      {body ? <p className="section-heading__copy">{body}</p> : null}
    </div>
  );
}

interface OrganicImageFrameProps {
  image: ImageAsset;
  className?: string;
  landscape?: boolean;
  priority?: boolean;
  sizes?: string;
}

export function OrganicImageFrame({
  image,
  className = "",
  landscape = false,
  priority = false,
  sizes = "(max-width: 768px) 84vw, 34vw",
}: OrganicImageFrameProps) {
  return (
    <figure
      className={`organic-frame ${landscape ? "organic-frame--landscape" : "organic-frame--portrait"} ${className}`.trim()}
    >
      <div className="organic-frame__media">
        <SafeImage
          image={image}
          fill
          priority={priority}
          sizes={sizes}
        />
      </div>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}

interface ServiceCardProps {
  service: Service;
  index: number;
  href?: string;
}

export function ServiceCard({ service, index, href }: ServiceCardProps) {
  return (
    <article className="service-card" data-reveal id={service.id}>
      <span className="service-card__index">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3>{service.name}</h3>
      <p>{service.shortDescription}</p>
      <div className="service-card__footer" aria-hidden="true">
        <span>{service.eyebrow}</span>
        <span>↗</span>
      </div>
      {href ? (
        <Link
          className="service-card__link"
          href={href}
          aria-label={`Learn more about ${service.name}`}
        />
      ) : null}
    </article>
  );
}

interface SessionDurationCardProps {
  session: SessionDuration;
}

export function SessionDurationCard({ session }: SessionDurationCardProps) {
  return (
    <article className="duration-card" data-reveal>
      <p className="duration-card__kicker">{session.title}</p>
      <p className="duration-card__time">
        {session.minutes}
        <small>minutes</small>
      </p>
      <div className="duration-card__footer">
        <p className="duration-card__price">{session.priceLabel}</p>
        <p className="duration-card__note">{session.description}</p>
      </div>
    </article>
  );
}

interface LocationContactCardProps {
  heading?: string;
  body?: string;
  headingLevel?: 2 | 3;
}

export function LocationContactCard({
  heading = siteContent.home.location.title,
  body = siteContent.home.location.body,
  headingLevel = 2,
}: LocationContactCardProps) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  const { location, currentAvailability } = siteContent.business;

  return (
    <div className="location-card" data-reveal>
      <Heading>{heading}</Heading>
      <p className="small-copy" style={{ marginTop: "1.25rem" }}>
        {body}
      </p>
      <address className="location-card__address">
        <strong>{location.venueName}</strong>
        <br />
        {location.streetAddress}
        <br />
        {location.addressLocality}, {location.addressRegion} {location.postalCode}
      </address>
      <dl className="location-card__availability">
        {currentAvailability.map((window) => (
          <div className="availability-row" key={window.day}>
            <dt>{window.day}</dt>
            <dd>{window.display}</dd>
          </div>
        ))}
      </dl>
      <div className="cta-actions">
        <ButtonLink href="/book" variant="primary">
          {siteContent.home.location.bookingActionLabel}
        </ButtonLink>
        <a
          className="button button--secondary"
          href={location.mapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          <span>Get Directions</span>
          <span className="button__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </div>
  );
}

interface FinalCtaProps {
  content: FinalCtaContent;
  secondaryHref?: string;
}

export function FinalCta({ content, secondaryHref = "/book" }: FinalCtaProps) {
  return (
    <section className="final-cta" aria-labelledby="final-cta-heading">
      <div className="container final-cta__inner">
        <div data-reveal>
          <p className="eyebrow">{content.eyebrow}</p>
          <h2 id="final-cta-heading" style={{ marginTop: "1.25rem" }}>
            {content.title}
          </h2>
        </div>
        <div className="final-cta__copy" data-reveal>
          <p>{content.body}</p>
          <div className="cta-actions">
            <ButtonLink href="/book" variant="light">
              {content.primaryActionLabel}
            </ButtonLink>
            {content.secondaryActionLabel ? (
              <ButtonLink href={secondaryHref} variant="ghost-light">
                {content.secondaryActionLabel}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ContourMotif({ side = "right" }: { side?: "left" | "right" }) {
  return (
    <span
      className={`contour-motif contour-motif--${side}`}
      aria-hidden="true"
    />
  );
}
