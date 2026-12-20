import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";
import { HomeHeader } from "../components/HomeHeader";
import { SiteFooter } from "../components/SiteFooter";
import { hero, services } from "../lib/homeData";

export const metadata: Metadata = {
  title: "Eco-Home Services | Ottawa Home & Commercial Services",
  description:
    "Explore reliable Ottawa home and commercial services from Eco-Home, including moving, cleaning, fencing, interlock, sod, driveway sealing and property care.",
};

const popularServices = [
  { number: "01", title: "Moving", description: "Local, residential and commercial moves.", href: "/moving" },
  { number: "02", title: "Cleaning", description: "Residential and commercial cleaning, quoted to scope.", href: "/cleaning" },
  { number: "03", title: "Fencing", description: "PVC, chain-link, wood and more.", href: "/fence-installation" },
  { number: "04", title: "Interlock", description: "Patios, walkways and outdoor entrances.", href: "/interlock" },
  { number: "05", title: "Sod", description: "Preparation and premium lawn installation.", href: "/sod" },
  { number: "06", title: "Driveways", description: "Asphalt sealing and surface protection.", href: "/driveway-sealing" },
];

export default function Home() {
  return (
    <div id="top" className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.heroSection}>
          <Image
            src="/img/Home.jpg"
            alt="Beautiful modern Ottawa home"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>Ottawa&apos;s all-in-one home service team</p>
            <h1>{hero.headline}</h1>
            <p className={styles.heroText}>{hero.description}</p>
            <div className={styles.heroActions}>
              <Link href="/contact" className={styles.primaryButton}>Get a Free Quote</Link>
              <Link href="/services" className={styles.secondaryButton}>Explore Services</Link>
            </div>
          </div>
        </section>

        <section className={styles.statsBand} aria-label="Company highlights">
          <div><strong>2019</strong><span>Serving local property owners since</span></div>
          <div><strong>{services.length}</strong><span>Residential and commercial services</span></div>
          <div><strong>Ottawa</strong><span>Local, responsive coordination</span></div>
          <div><strong>One team</strong><span>Multiple home solutions</span></div>
        </section>

        <section className={styles.popularServices} aria-label="Popular services">
          {popularServices.map((service) => (
            <Link className={styles.popularService} href={service.href} key={service.number}>
              <span>{service.number}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <b>View service <span aria-hidden="true">→</span></b>
            </Link>
          ))}
        </section>

        <section className={styles.homeOverview}>
          <p className={styles.sectionEyebrow}>Eco-Home Services</p>
          <h2>Home and commercial support, without the clutter.</h2>
          <p>
            Find the right service page for your project, learn about commercial
            support, or get to know our local team. Each page has details and a
            clear next step.
          </p>
          <div className={styles.homeOverviewLinks}>
            <Link href="/services">Browse all services</Link>
            <Link href="/commercial">Commercial services</Link>
            <Link href="/about">About Eco-Home</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
