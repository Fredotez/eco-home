"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "../app/page.module.css";

const serviceLinks = [
  { label: "Moving", href: "/moving" },
  { label: "PVC Fence Installation", href: "/#services" },
  { label: "Interlock", href: "/interlock" },
  { label: "Painting", href: "/#service-premium-painting-services" },
  { label: "Sod Installation", href: "/#service-outdoor-yard-services" },
  { label: "Driveway Sealing", href: "/#service-home-improvement-projects" },
  { label: "Cleaning", href: "/#services" },
  { label: "Junk Removal", href: "/#service-junk-removal-property-clearing" },
  { label: "Landscaping", href: "/#service-outdoor-yard-services" },
  {
    label: "Delivery",
    href: "/#service-item-delivery-commercial-logistics",
  },
  { label: "Repairs & Handyman", href: "/#service-repairs-handyman-work" },
  { label: "Seasonal Services", href: "/#service-seasonal-maintenance" },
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
          <div className={styles.servicesMenu}>
            <button
              className={styles.menuToggle}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="services-menu"
              onClick={() => setServicesOpen((open) => !open)}
            >
              Services <span aria-hidden="true">⌄</span>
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
              {serviceLinks.map((service) => (
                <Link
                  key={service.label}
                  href={service.href}
                  tabIndex={servicesOpen ? 0 : -1}
                  onClick={closeMenus}
                >
                  {service.label}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/#commercial" onClick={closeMenus}>
            Commercial
          </Link>
          <Link href="/#realtor-partners" onClick={closeMenus}>
            Realtor Partners
          </Link>
          <Link href="/blog" onClick={closeMenus}>
            Tips &amp; Guides
          </Link>
          <Link href="/#contact" onClick={closeMenus}>
            Contact
          </Link>
        </nav>

        <Link
          href="/#contact"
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
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </header>
    </>
  );
}
