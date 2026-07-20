"use client";

import { useEffect, useState } from "react";
import type { FaqItem, Testimonial } from "@/content/site";
import { siteContent } from "@/content/site";

export function RevealManager() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const registered = new WeakSet<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    function register(item: HTMLElement) {
      if (registered.has(item)) return;
      registered.add(item);
      observer.observe(item);
    }

    document
      .querySelectorAll<HTMLElement>("[data-reveal]")
      .forEach(register);

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return;
          if (node.matches("[data-reveal]")) register(node);
          node.querySelectorAll<HTMLElement>("[data-reveal]").forEach(register);
        });
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return null;
}

export function TestimonialCarousel({
  testimonials,
}: {
  testimonials: readonly Testimonial[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const labels = siteContent.home.testimonials;
  const testimonial = testimonials[activeIndex];

  function previous() {
    setActiveIndex((index) =>
      index === 0 ? testimonials.length - 1 : index - 1,
    );
  }

  function next() {
    setActiveIndex((index) =>
      index === testimonials.length - 1 ? 0 : index + 1,
    );
  }

  if (!testimonial) {
    return <p className="small-copy">Client reflections will be added here.</p>;
  }

  return (
    <div className="testimonial" aria-live="polite">
      <blockquote className="testimonial__quote" key={testimonial.id}>
        {testimonial.quote.split("\n\n").map((paragraph) => (
          <p key={paragraph} style={{ marginBottom: "0.8em" }}>
            {paragraph}
          </p>
        ))}
      </blockquote>
      <p className="testimonial__attribution">
        {testimonial.initials} · {testimonial.date}
      </p>
      <div className="testimonial__controls">
        <span className="testimonial__count">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(testimonials.length).padStart(2, "0")}
        </span>
        <div className="testimonial__buttons">
          <button
            className="circle-button"
            type="button"
            aria-label={labels.previousLabel}
            onClick={previous}
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            className="circle-button"
            type="button"
            aria-label={labels.nextLabel}
            onClick={next}
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const open = item.id === openId;
        const buttonId = `faq-button-${item.id}`;
        const panelId = `faq-panel-${item.id}`;

        return (
          <div className="accordion__item" data-open={open} key={item.id}>
            <h2>
              <button
                className="accordion__button"
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenId(open ? null : item.id)}
              >
                <span className="accordion__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="accordion__question">{item.question}</span>
                <span className="accordion__icon" aria-hidden="true" />
              </button>
            </h2>
            <div className="accordion__panel-grid">
              <div
                className="accordion__panel"
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={open ? undefined : true}
              >
                <div className="accordion__panel-inner">
                  {item.answer.map((paragraph) => (
                    <p key={paragraph} style={{ marginBottom: "0.85rem" }}>
                      {paragraph}
                    </p>
                  ))}
                  {item.relatedContent === "sessionRates" ? (
                    <ul
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.5rem",
                        marginTop: "1rem",
                        listStyle: "none",
                      }}
                    >
                      {siteContent.sessions.map((session) => (
                        <li
                          key={session.id}
                          style={{
                            border: "1px solid var(--rule)",
                            borderRadius: "999px",
                            padding: "0.45rem 0.75rem",
                            background: "var(--surface)",
                            color: "var(--ink)",
                            fontSize: "0.82rem",
                          }}
                        >
                          {session.minutes} min · {session.priceLabel}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {item.relatedContent === "location" ? (
                    <a
                      className="text-link"
                      href={siteContent.business.location.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ marginTop: "0.6rem" }}
                    >
                      View studio on Google Maps
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function AcuityScheduler() {
  const [status, setStatus] = useState<"loading" | "ready" | "delayed">(
    "loading",
  );
  const scheduler = siteContent.business.scheduler;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "delayed" : current));
    }, 12000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      className="scheduler-shell"
      aria-label="Online appointment scheduler"
      aria-busy={status === "loading"}
    >
      <div className="scheduler-shell__header">
        <span className="scheduler-shell__title">Secure scheduling · Acuity</span>
        <a
          className="scheduler-shell__fallback"
          href={scheduler.publicUrl}
          target="_blank"
          rel="noreferrer"
        >
          {scheduler.fallbackLabel} ↗
        </a>
      </div>
      <div className="scheduler-frame-wrap">
        <div
          className="scheduler-loading"
          data-status={status}
          aria-live="polite"
          aria-hidden={status === "ready"}
        >
          <div className="scheduler-loading__inner">
            <span className="scheduler-loading__mark" aria-hidden="true" />
            <p>
              {status === "delayed"
                ? scheduler.blockedMessage
                : scheduler.loadingMessage}
            </p>
            {status === "delayed" ? (
              <a
                className="button button--secondary"
                href={scheduler.publicUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>{scheduler.fallbackLabel}</span>
                <span className="button__arrow" aria-hidden="true">↗</span>
              </a>
            ) : null}
          </div>
        </div>
        <iframe
          className="scheduler-frame"
          src={scheduler.embedUrl}
          title={scheduler.iframeTitle}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("delayed")}
        />
      </div>
      <noscript>
        <p className="embed-noscript">
          {scheduler.noScriptMessage}{" "}
          <a href={scheduler.publicUrl}>{scheduler.fallbackLabel}</a>
        </p>
      </noscript>
    </section>
  );
}

export function LocationMap() {
  const [status, setStatus] = useState<"loading" | "ready" | "delayed">(
    "loading",
  );
  const location = siteContent.business.location;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setStatus((current) => (current === "loading" ? "delayed" : current));
    }, 10000);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="map-shell" aria-label="Studio map and directions">
      <div className="map-shell__frame-wrap" aria-busy={status === "loading"}>
        <div
          className="map-loading"
          data-status={status}
          aria-live="polite"
          aria-hidden={status === "ready"}
        >
          <span className="map-loading__mark" aria-hidden="true" />
          <p>
            {status === "delayed"
              ? "The map could not be confirmed in this browser. Use Get Directions for the studio location."
              : "Loading studio map…"}
          </p>
        </div>
        <iframe
          className="map-frame"
          src={location.mapsEmbedUrl}
          title={location.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("delayed")}
        />
      </div>
      <div className="map-shell__details">
        <address>
          <strong>{location.venueName}</strong>
          <br />
          {location.streetAddress}
          <br />
          {location.addressLocality}, {location.addressRegion} {location.postalCode}
        </address>
        <div>
          <p>{location.parkingNote}</p>
          <a
            className="button button--secondary"
            href={location.mapsUrl}
            target="_blank"
            rel="noreferrer"
          >
            <span>Get Directions</span>
            <span className="button__arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
