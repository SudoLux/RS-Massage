import Link from "next/link";
import { siteContent, siteNavigation } from "@/content/site";

export function SiteFooter() {
  const { business, footer } = siteContent;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <h2>{business.name}</h2>
          <p>{footer.tagline}</p>
        </div>
        <div>
          <p className="footer-heading">{footer.navigationLabel}</p>
          <ul className="footer-list">
            {siteNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="footer-heading">{footer.contactLabel}</p>
          <ul className="footer-list">
            <li>
              <a href={business.contact.emailHref}>{business.contact.email}</a>
            </li>
            <li>
              <a href={business.contact.phoneHref}>
                {business.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <address style={{ fontStyle: "normal" }}>
                {business.location.streetAddress}
                <br />
                {business.location.addressLocality}, {business.location.addressRegion}{" "}
                {business.location.postalCode}
              </address>
            </li>
            <li className="footer-hours">
              <span>Hours</span>
              <span>
                {business.currentAvailability
                  .map((window) => `${window.shortDay} ${window.display}`)
                  .join(" · ")}
              </span>
            </li>
            {business.socialLinks.map((social) => (
              <li key={social.platform}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.platform} ↗
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer-base">
        <span>© {year} {business.name}. All rights reserved.</span>
        <span>{footer.legalLine}</span>
      </div>
    </footer>
  );
}
