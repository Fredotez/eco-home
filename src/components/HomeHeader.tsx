"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "../app/page.module.css";
import { QuoteCartWidget } from "./QuoteCartWidget";

const serviceGroups = [
  {
    title: "Moving & logistics",
    links: [
      { label: "Moving services", href: "/moving" },
      { label: "Item delivery", href: "/moving#delivery" },
      { label: "Junk removal", href: "/moving#junk-removal" },
      { label: "Commercial services", href: "/commercial" },
    ],
  },
  {
    title: "Outdoor services",
    links: [
      { label: "Fence installation", href: "/fence-installation" },
      { label: "Interlock & paver sealing", href: "/interlock" },
      { label: "Sod & lawn restoration", href: "/sod" },
      { label: "Driveway sealing", href: "/driveway-sealing" },
    ],
  },
  {
    title: "Home & property care",
    links: [
      { label: "All services", href: "/services" },
      { label: "Handyman & senior assistance", href: "/handyman" },
      { label: "Cleaning services", href: "/cleaning" },
      { label: "Painting services", href: "/services#service-premium-painting-services" },
      { label: "Seasonal services", href: "/services#service-seasonal-maintenance" },
      { label: "Request a quote", href: "/contact" },
    ],
  },
];

export function HomeHeader() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function closeMenus() {
    setServicesOpen(false);
    setMenuOpen(false);
  }

  function handleServicesMouseEnter() {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      setServicesOpen(true);
    }
  }

  function handleServicesMouseLeave() {
    if (
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !headerRef.current?.contains(document.activeElement)
    ) {
      setServicesOpen(false);
    }
  }

  return (
    <>
      <div className={styles.utilityBar}>
        <span>Serving Ottawa, Gatineau and surrounding communities</span>
        <div>
          <a href="tel:+13433140177">343-314-0177</a>
          <a href="mailto:info@ecohomeservices.ca">
            info@ecohomeservices.ca
          </a>
        </div>
      </div>

      <header className={styles.siteHeader} ref={headerRef}>
        <Link
          href="/"
          className={styles.brandLink}
          aria-label="Eco-Home Services home"
          onClick={closeMenus}
        >
          <Image
            src="/img/Logo-Reference.png"
            alt="Eco-Home Services"
            width={160}
            height={66}
            className={styles.brandLogo}
          />
        </Link>

        <nav
          id="primary-navigation"
          className={menuOpen ? `${styles.navigation} ${styles.navigationOpen}` : styles.navigation}
          aria-label="Main navigation"
        >
          <Link href="/" onClick={closeMenus}>
            Home
          </Link>
          <div
            className={styles.servicesMenu}
            onMouseEnter={handleServicesMouseEnter}
            onMouseLeave={handleServicesMouseLeave}
          >
            <button
              className={styles.menuToggle}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() =>
                setServicesOpen((open) =>
                  window.matchMedia("(hover: hover) and (pointer: fine)").matches
                    ? true
                    : !open,
                )
              }
            >
              Services
              <svg
                className={styles.menuChevron}
                aria-hidden="true"
                viewBox="0 0 16 16"
              >
                <path d="m3 6 5 5 5-5" />
              </svg>
            </button>
            <div
              id="services-menu"
              className={
                servicesOpen
                  ? `${styles.menuPanel} ${styles.menuPanelOpen}`
                  : styles.menuPanel
              }
              aria-hidden={!servicesOpen}
            >
              {serviceGroups.map((group) => (
                <section className={styles.menuGroup} key={group.title}>
                  <p>{group.title}</p>
                  {group.links.map((service) => (
                    <Link
                      key={service.label}
                      href={service.href}
                      tabIndex={servicesOpen ? 0 : -1}
                      onClick={closeMenus}
                    >
                      {service.label}
                    </Link>
                  ))}
                </section>
              ))}
            </div>
          </div>
          <Link href="/commercial" onClick={closeMenus}>
            Commercial
          </Link>
          <Link href="/realtor-partners" onClick={closeMenus}>
            Realtor Partners
          </Link>
          <Link href="/blog" onClick={closeMenus}>
            Tips &amp; Guides
          </Link>
          <Link href="/contact" onClick={closeMenus}>
            Contact
          </Link>
          <Link
            href="/contact"
            className={styles.mobileQuoteLink}
            onClick={closeMenus}
          >
            Get a Free Quote
          </Link>
        </nav>

        <Link
          href="/contact"
          className={styles.primaryCta}
          onClick={closeMenus}
        >
          Get a Free Quote
        </Link>
        <button
          className={styles.mobileToggle}
          type="button"
          aria-controls="primary-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            {menuOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </header>
      <QuoteCartWidget />
    </>
  );
}
