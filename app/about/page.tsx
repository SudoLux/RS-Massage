import Link from "next/link";
import { FinalCta, OrganicImageFrame } from "@/components/site-ui";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/about");

export default function AboutPage() {
  const { aboutPage, business, images } = siteContent;

  return (
    <main id="main-content">
      <section className="section section--surface" aria-labelledby="about-page-heading">
        <div className="container about-hero">
          <div className="about-hero__copy" data-reveal>
            <p className="eyebrow">{aboutPage.eyebrow}</p>
            <h1 className="page-title" id="about-page-heading">
              {aboutPage.title}
            </h1>
            <p className="lead">{aboutPage.introduction}</p>
            <p className="trust-line">
              <span>{business.licenses[0].display}</span>
              <span>{business.yearsPracticingLabel}</span>
            </p>
          </div>
          <div className="about-hero__image" data-reveal>
            <OrganicImageFrame
              image={images.portrait}
              priority
              sizes="(max-width: 992px) 70vw, 32vw"
            />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="about-story-heading">
        <div className="container editorial-grid">
          <aside className="editorial-grid__aside" data-reveal>
            <div className="editorial-grid__aside-inner">
              <p className="eyebrow">Path to practice</p>
              <h2
                className="section-title"
                id="about-story-heading"
                style={{ marginTop: "1rem" }}
              >
                {aboutPage.storyTitle}
              </h2>
            </div>
          </aside>
          <div className="editorial-grid__body">
            {aboutPage.story.map((paragraph, index) => (
              <div className="editorial-block" key={paragraph} data-reveal>
                <span className="editorial-block__index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className={index === 0 ? "lead" : undefined}>{paragraph}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="credentials-heading">
        <div className="container credentials-grid">
          <div data-reveal>
            <p className="eyebrow">Professional foundation</p>
            <h2
              className="section-title"
              id="credentials-heading"
              style={{ marginTop: "1rem" }}
            >
              {aboutPage.credentialsTitle}
            </h2>
            <p className="small-copy" style={{ marginTop: "1.25rem" }}>
              Rachel’s listed education and training reflect a practice shaped by both the sciences and a sustained interest in the mind-body relationship.
            </p>
          </div>
          <ul className="credential-list" data-reveal>
            {business.licenses.map((license) => (
              <li className="credential-item" key={license.number}>
                <span className="credential-item__type">{license.jurisdiction} license</span>
                <span className="credential-item__name">
                  {license.credential} · #{license.number}
                </span>
              </li>
            ))}
            {business.credentials.map((credential) => (
              <li className="credential-item" key={`${credential.type}-${credential.name}`}>
                <span className="credential-item__type">{credential.type}</span>
                <span className="credential-item__name">
                  {credential.name}
                  {credential.issuer ? (
                    <small
                      style={{
                        display: "block",
                        marginTop: "0.4rem",
                        color: "var(--muted)",
                        fontFamily: "var(--font-body)",
                        fontSize: "0.8rem",
                        letterSpacing: 0,
                      }}
                    >
                      {credential.issuer}
                    </small>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--night" aria-labelledby="about-approach-heading">
        <div className="container intro-grid">
          <div className="intro-grid__aside" data-reveal>
            <p className="eyebrow">A collaborative practice</p>
            <p className="small-copy" style={{ marginTop: "1.25rem", color: "var(--on-dark-muted)" }}>
              Your comfort, feedback, and boundaries remain part of the session from beginning to end.
            </p>
          </div>
          <div className="intro-grid__main" data-reveal>
            <h2 id="about-approach-heading" style={{ color: "var(--on-dark)" }}>
              {aboutPage.approachTitle}
            </h2>
            <p style={{ color: "var(--on-dark-muted)" }}>{aboutPage.approachBody}</p>
            <Link className="text-link" href="/services" style={{ color: "var(--on-dark)" }}>
              Explore Rachel’s approach
            </Link>
          </div>
        </div>
      </section>

      <FinalCta content={aboutPage.finalCta} />
    </main>
  );
}
