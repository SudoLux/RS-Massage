# Rachel Suen, LMT

Production-ready website for Rachel Suen’s Portland massage therapy practice. This export is self-contained: it has no hosted Sites project ID, external image hotlinks, database, authentication, payment-processing code, or required environment variables.

## Routes

- `/` — Home
- `/services` — Services and session rates
- `/about` — Practitioner background and credentials
- `/faqs-policies` — FAQs and booking policies
- `/book` — Acuity scheduler, availability, location, and contact details

## Content updates

Business information, navigation, prices, services, testimonials, FAQs, the announcement banner, page copy, SEO data, and Acuity URLs live in `content/site.ts`. Update that file rather than repeating business details in components.

## Development

Requires Node.js `>=22.13.0`.

```bash
npm install
npm run dev
npm run lint
npm test
```

`npm run build` creates a production build. `npm test` creates that build and verifies the rendered route shell, business configuration, local image assets, scheduler fallback, location, and availability.

## GitHub

Initialize and commit the repository locally:

```bash
git init
git add .
git commit -m "Initial commit"
```

After creating an empty GitHub repository, connect and push it:

```bash
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

This frontend does not implement authentication, a database, or payment processing. Scheduling and any payment steps stay inside Acuity.
