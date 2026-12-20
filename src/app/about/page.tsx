import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { whyChoose } from "../../lib/homeData";

export const metadata: Metadata = {
  title: "About Eco-Home Services | Ottawa",
  description:
    "Meet Eco-Home Services, a local Ottawa team coordinating reliable moving, cleaning, home improvement and property services.",
};

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>About Eco-Home Services</p>
          <h1>Practical support for homes and properties.</h1>
          <p>
            Eco-Home brings together moving support, cleaning, property
            improvements and seasonal care under one local team, with clear
            communication from the first request through the work.
          </p>
        </section>
        <section className={styles.whyUs}>
          <div>
            <p className={styles.heroEyebrow}>Why Eco-Home</p>
            <h2>Your property is part of the job.</h2>
          </div>
          <div className={styles.whyList}>
            {whyChoose.map((item) => (
              <p key={item.title}>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </p>
            ))}
          </div>
        </section>
        <section className={styles.homeOverview}>
          <h2>Serving Ottawa and nearby communities.</h2>
          <p>See where we work and how to confirm availability for your address.</p>
          <div className={styles.homeOverviewLinks}>
            <Link href="/service-area">Explore our service area</Link>
            <Link href="/services">Browse services</Link>
            <Link href="/contact">Talk to our team</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
