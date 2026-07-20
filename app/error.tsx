"use client";

import Link from "next/link";

export default function RouteError({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="not-found" role="alert">
      <div className="not-found__inner">
        <p className="eyebrow">Page interrupted</p>
        <h1>This page needs another moment.</h1>
        <p>
          The rest of the website is still available. Try this page again or
          return home.
        </p>
        <div className="cta-actions" style={{ justifyContent: "center" }}>
          <button className="button button--primary" type="button" onClick={reset}>
            <span>Try Again</span>
            <span className="button__arrow" aria-hidden="true">→</span>
          </button>
          <Link className="button button--secondary" href="/">
            <span>Return Home</span>
            <span className="button__arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
