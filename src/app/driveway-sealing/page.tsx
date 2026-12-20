import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHeader } from "../../components/HomeHeader";
import { googleBusinessProfileUrl } from "../../lib/siteLinks";
import styles from "./driveway-sealing.module.css";

export const metadata: Metadata = {
  title: "Driveway Sealing Ottawa | Asphalt Sealcoating",
  description:
    "Get residential asphalt driveway sealing in Ottawa, including surface cleaning, preparation and sealcoating. Serving Kanata, Barrhaven, Orléans, Nepean and nearby areas.",
};

const benefits = [
  {
    number: "01",
    title: "A refreshed appearance",
    description:
      "A professionally applied sealcoat gives suitable asphalt a clean, consistent finish.",
  },
  {
    number: "02",
    title: "Surface protection",
    description:
      "Sealcoating helps protect asphalt from everyday exposure to weather, sunlight and vehicle use.",
  },
  {
    number: "03",
    title: "Prepared with care",
    description:
      "Cleaning and preparation help the sealer adhere evenly. We review the surface before recommending work.",
  },
];

const steps = [
  ["Assess", "We review the asphalt surface, access and condition to confirm the appropriate scope."],
  ["Prepare", "The driveway is cleaned and prepared for application. Significant damage may need separate repair."],
  ["Apply", "Sealer is applied to the eligible asphalt surface for a refreshed, even finish."],
  ["Aftercare", "We explain drying and access guidance for your specific project so the surface can cure properly."],
];

export default function DrivewaySealingPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <Image
            src="/img/DrivewayLay.jpeg"
            alt="Residential asphalt driveway"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Asphalt driveway care · Ottawa</p>
            <h1>Refresh your driveway. Protect what&apos;s underneath.</h1>
            <p>
              Eco-Home Services cleans, prepares and seals eligible asphalt
              driveways with care—from the first surface review to aftercare guidance.
            </p>
            <div className={styles.heroActions}>
              <Link href="/project-estimate/driveway-sealing">Build a driveway estimate</Link>
              <a href="tel:+13433140177">Call or text 343-314-0177</a>
            </div>
          </div>
        </section>

        <section className={styles.intro}>
          <div>
            <p className={styles.sectionEyebrow}>Driveway sealing</p>
            <h2>Professional preparation makes a better finish.</h2>
          </div>
          <p>
            Asphalt sealing is a maintenance service for suitable driveway
            surfaces. We review the condition first, prepare the area, and apply
            sealcoat where it is appropriate. Cracks, potholes, drainage problems
            or severely deteriorated asphalt may require additional repair or a
            different solution.
          </p>
        </section>

        <section className={styles.benefits} aria-label="Benefits of driveway sealing">
          {benefits.map((benefit) => (
            <article key={benefit.number}>
              <span>{benefit.number}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </section>

        <section className={styles.process}>
          <div className={styles.processIntro}>
            <p className={styles.sectionEyebrow}>Our approach</p>
            <h2>From surface review to aftercare.</h2>
            <p>
              Every driveway is different. We confirm the condition and scope
              before providing a project estimate.
            </p>
          </div>
          <ol>
            {steps.map(([title, description], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{title}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.preparation}>
          <div>
            <p className={styles.sectionEyebrow}>Before your service</p>
            <h2>Help us plan the right scope.</h2>
            <p>
              When you request an estimate, share your address or neighbourhood,
              approximate driveway dimensions, surface condition and any access
              considerations. Photos can help us understand the project.
            </p>
          </div>
          <aside>
            <h3>Season and surface conditions matter.</h3>
            <p>
              Application timing depends on suitable weather and surface
              conditions. We&apos;ll provide project-specific drying and access
              instructions after confirming your service.
            </p>
            <Link href="/project-estimate/driveway-sealing">Build a driveway estimate</Link>
          </aside>
        </section>

        <section className={styles.serviceArea}>
          <div>
            <p className={styles.sectionEyebrow}>Locally serving</p>
            <h2>Ottawa and nearby communities.</h2>
            <p>Including Kanata, Barrhaven, Orléans, Nepean and surrounding areas. Availability depends on location, surface condition and schedule.</p>
          </div>
          <a href="tel:+13433140177">343-314-0177</a>
        </section>
      </main>
      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Driveway sealing · Property services</span>
        <Link href="/">Eco-Home Services home</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
