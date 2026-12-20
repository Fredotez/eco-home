import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./cleaning.module.css";
import pageStyles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { SiteFooter } from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Cleaning Services in Ottawa | Eco-Home Services",
  description:
    "Request residential, office or commercial post-construction cleaning in Ottawa. Eco-Home confirms the site scope, access and schedule before quoting.",
};

export default function CleaningPage() {
  return (
    <div className={pageStyles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <p className={styles.eyebrow}>Cleaning services in Ottawa</p>
            <h1>Residential and commercial cleaning, quoted to scope.</h1>
            <p>
              From home and office cleaning to commercial construction and
              post-construction cleanup, we review the space, requirements and
              schedule before preparing a custom quote.
            </p>
            <div className={styles.actions}>
              <Link href="/project-estimate/cleaning-services">Request a cleaning quote</Link>
              <Link href="/contact">Contact our team</Link>
            </div>
          </div>
          <div className={styles.image}>
            <Image
              src="/img/Repairs2.jpg"
              alt="Commercial renovation space prepared for post-construction cleaning"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              priority
            />
          </div>
        </section>
        <section className={styles.details}>
          <article>
            <h2>Residential cleaning</h2>
            <p>Share the home size, requested rooms, current condition and preferred schedule.</p>
          </article>
          <article>
            <h2>Office and commercial cleaning</h2>
            <p>Tell us about the property, access hours, required areas and service frequency.</p>
          </article>
          <article>
            <h2>Post-construction cleaning</h2>
            <p>
              We review project stage, site conditions, debris, surfaces, access
              requirements and handover timing before confirming the scope.
            </p>
          </article>
          <div className={styles.notice}>
            Cleaning is custom-quoted; the estimate depends on site size,
            condition, requested tasks, access and schedule. A request does not
            confirm availability until our team follows up.
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
