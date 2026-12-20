import Link from "next/link";
import styles from "../app/page.module.css";
import { googleBusinessProfileUrl } from "../lib/siteLinks";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <strong>ECO-HOME <span>SERVICES</span></strong>
      <span>Moving · Cleaning · Home improvements · Property services</span>
      <span>Ottawa, Gatineau and surrounding communities</span>
      <nav aria-label="Footer navigation">
        <Link href="/">Home</Link>
        <Link href="/services">Services</Link>
        <Link href="/commercial">Commercial</Link>
        <Link href="/about">About</Link>
        <Link href="/service-area">Service Area</Link>
        <Link href="/realtor-partners">Realtor Partners</Link>
        <Link href="/blog">Tips &amp; Guides</Link>
        <Link href="/contact">Contact</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
      </nav>
      <small>© {new Date().getFullYear()} Eco-Home Services.</small>
    </footer>
  );
}
