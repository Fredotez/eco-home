import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { SiteFooter } from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Eco-Home Service Areas | Ottawa & Gatineau",
  description:
    "Check Eco-Home Services' Ottawa and Gatineau service area, including Kanata, Orléans, Barrhaven, Nepean, Gloucester and Stittsville.",
};

const areas = [
  "Ottawa",
  "Gatineau",
  "Kanata",
  "Orléans",
  "Barrhaven",
  "Nepean",
  "Gloucester",
  "Stittsville",
  "Rockcliffe Park",
  "Rothwell Heights",
];

export default function ServiceAreaPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>Service area</p>
          <h1>Local home services across Ottawa and Gatineau.</h1>
          <p>
            Service availability depends on the type of work, crew schedule and
            travel requirements. Contact us with your address and preferred
            timing to confirm coverage.
          </p>
        </section>
        <section className={styles.serviceArea}>
          <div>
            <p className={styles.sectionEyebrow}>Communities we serve</p>
            <h2>Tell us where your project is located.</h2>
            <p className={styles.sectionText}>
              We serve Ottawa, Gatineau and surrounding communities for many
              home and commercial services. Some projects may require additional
              scheduling or travel coordination.
            </p>
            <div className={styles.areaTags}>
              {areas.map((area) => <span key={area}>{area}</span>)}
            </div>
          </div>
          <aside>
            <h3>Not sure if we cover your address?</h3>
            <p>
              Send your location, service needed and timing. We will confirm
              availability before preparing your estimate.
            </p>
            <Link className={styles.primaryButton} href="/contact">Check availability</Link>
          </aside>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
