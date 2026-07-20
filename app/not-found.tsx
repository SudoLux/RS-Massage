import { ButtonLink } from "@/components/site-ui";

export default function NotFound() {
  return (
    <main id="main-content" className="not-found">
      <div className="not-found__inner">
        <p className="eyebrow">Page not found</p>
        <h1>Let’s find your way back.</h1>
        <p>
          The page you were looking for may have moved as Rachel’s new site took shape.
        </p>
        <ButtonLink href="/">Return Home</ButtonLink>
      </div>
    </main>
  );
}
