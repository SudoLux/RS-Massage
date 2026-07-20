"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { siteContent, siteNavigation } from "@/content/site";

function isActiveRoute(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    document.body.classList.add("menu-open");
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;

      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const { business } = siteContent;

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <div className="site-chrome">
        <header className="site-header">
          <div className="header-inner">
            <Link className="brand" href="/" aria-label={`${business.name} home`}>
              <span className="brand__mark" aria-hidden="true">
                RS
              </span>
              <span className="brand__text">
                <span className="brand__name">Rachel Suen</span>
                <span className="brand__license">Licensed Massage Therapist</span>
              </span>
            </Link>

            <nav className="desktop-nav" aria-label="Main navigation">
              <ul className="desktop-nav__links">
                {siteNavigation.slice(0, -1).map((item) => (
                  <li key={item.href}>
                    <Link
                      className="desktop-nav__link"
                      href={item.href}
                      aria-label={item.ariaLabel}
                      aria-current={
                        isActiveRoute(pathname, item.href) ? "page" : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="button button--primary" href="/book">
                <span>Book a Session</span>
                <span className="button__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </nav>

            <button
              ref={triggerRef}
              className="mobile-menu-button"
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
            >
              <span className="mobile-menu-button__lines" aria-hidden="true" />
            </button>
          </div>
        </header>
      </div>

      <button
        className="drawer-backdrop"
        data-open={menuOpen}
        type="button"
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        ref={drawerRef}
        id="mobile-navigation"
        className="mobile-drawer"
        data-open={menuOpen}
        aria-hidden={!menuOpen}
        aria-modal="true"
        aria-label="Mobile navigation"
        role="dialog"
        inert={menuOpen ? undefined : true}
      >
        <div className="mobile-drawer__top">
          <span className="mobile-drawer__title">Navigate</span>
          <button
            ref={closeRef}
            className="mobile-drawer__close"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => {
              setMenuOpen(false);
              triggerRef.current?.focus();
            }}
          >
            ×
          </button>
        </div>
        <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
          <ul>
            {siteNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-label={item.ariaLabel}
                  onClick={() => setMenuOpen(false)}
                  aria-current={
                    isActiveRoute(pathname, item.href) ? "page" : undefined
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-drawer__footer">
          <a href={business.contact.emailHref}>{business.contact.email}</a>
          <Link
            className="button button--primary"
            href="/book"
            onClick={() => setMenuOpen(false)}
          >
            Book a Session
          </Link>
        </div>
      </aside>

      <Link className="mobile-sticky-book" href="/book">
        <span>Book a Session</span>
        <span aria-hidden="true">→</span>
      </Link>
    </>
  );
}
