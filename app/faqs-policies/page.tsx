import { FaqAccordion } from "@/components/interactive";
import { ButtonLink, FinalCta } from "@/components/site-ui";
import { siteContent } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata("/faqs-policies");

export default function FaqsPoliciesPage() {
  const { faqPage, faqs, business } = siteContent;

  return (
    <main id="main-content">
      <section className="page-hero" aria-labelledby="faq-page-heading">
        <div className="container page-hero__grid">
          <div data-reveal>
            <p className="eyebrow">{faqPage.eyebrow}</p>
            <h1 className="page-title" id="faq-page-heading">
              {faqPage.title}
            </h1>
          </div>
          <div className="page-hero__side" data-reveal>
            <p className="lead">{faqPage.introduction}</p>
            <div className="cta-actions">
              <ButtonLink href="/book">Book a Session</ButtonLink>
            </div>
          </div>
        </div>
        <span className="page-hero__index" aria-hidden="true">
          03
        </span>
      </section>

      <section className="section section--surface" aria-labelledby="faq-list-heading">
        <div className="container faq-layout">
          <aside className="policy-card" data-reveal>
            <p className="policy-card__label">Important policy</p>
            <h2 id="faq-list-heading">Please allow 24 hours.</h2>
            <p>
              A card is required to reserve your appointment. Cancellations or reschedules made with less than 24 hours’ notice—and missed appointments—are charged at the full session rate.
            </p>
            <p className="small-copy">
              Need to make a change? Text {business.contact.phoneDisplay} as soon as you can.
            </p>
            <div className="cta-actions">
              <a
                className="button button--secondary"
                href={`sms:${business.contact.phoneDigits}`}
              >
                <span>Text Rachel</span>
                <span className="button__arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </aside>
          <div aria-label="Frequently asked questions">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <FinalCta
        content={{
          eyebrow: "Questions are welcome",
          title: "Feel comfortable before you arrive.",
          body: faqPage.contactPrompt,
          primaryActionLabel: "Book a Session",
          secondaryActionLabel: faqPage.contactActionLabel,
        }}
      />
    </main>
  );
}
