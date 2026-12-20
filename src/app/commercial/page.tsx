import type { Metadata } from "next";
import Link from "next/link";
import styles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { SiteFooter } from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Commercial Property Services in Ottawa | Eco-Home",
  description:
    "Commercial moving, labour-only office unloading, post-construction cleaning, property turnovers, deliveries and exterior services in Ottawa and Gatineau.",
};

const commercialServices = [
  {
    title: "Office and business moving",
    description:
      "Office relocations, internal moves, furniture handling and packing support. Labour-only unloading is available when you arrange transportation separately.",
    href: "/moving",
  },
  {
    title: "Post-construction cleaning",
    description:
      "Commercial construction and renovation cleanup, with scope, access and scheduling confirmed for each site.",
    href: "/cleaning",
  },
  {
    title: "Turnovers and make-ready work",
    description:
      "Coordinate cleaning, junk removal, painting, minor repairs and property preparation between occupants.",
    href: "/services",
  },
  {
    title: "Commercial delivery",
    description:
      "Business items, project materials, scheduled stops, receiving support and room-of-choice placement.",
    href: "/moving",
  },
  {
    title: "Exterior improvements",
    description:
      "Fencing, interlock, sod and driveway services for eligible commercial properties.",
    href: "/services",
  },
  {
    title: "Site clearing",
    description:
      "Office furniture, unwanted contents, eligible renovation material and property cleanouts.",
    href: "/moving",
  },
];

export default function CommercialPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>Commercial and property services</p>
          <h1>Commercial services in Ottawa and Gatineau</h1>
          <p>
            Coordinate office moving, labour-only unloading, post-construction
            cleaning, property turnovers and delivery through one local team.
          </p>
        </section>
        <section className={styles.commercialSection}>
          <div className={styles.commercialIntro}>
            <p className={styles.heroEyebrow}>For businesses and property teams</p>
            <h2>One local contact for your property project.</h2>
            <p>
              We help offices, retail locations, property managers, real estate
              professionals, landlords and contractors coordinate work around
              site access, deadlines and handovers.
            </p>
            <div className={styles.audienceTags}>
              <span>Property managers</span>
              <span>Real estate teams</span>
              <span>Offices and retailers</span>
              <span>Landlords</span>
              <span>Contractors</span>
            </div>
            <div className={styles.heroActions}>
              <Link className={styles.primaryButton} href="/contact">Request commercial information</Link>
              <Link className={styles.secondaryButton} href="/realtor-partners">Realtor partnerships</Link>
            </div>
          </div>
          <div className={styles.commercialGrid}>
            {commercialServices.map((service, index) => (
              <article key={service.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Link className={styles.commercialCardLink} href={service.href}>
                  Explore service <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
          <p className={styles.commercialFooter}>
            <strong>Need a service plan?</strong> Share the property type,
            required services, address, deadline and access conditions. We will
            confirm availability and prepare a scope-based quote.
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
