import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHeader } from "../../components/HomeHeader";
import { googleBusinessProfileUrl } from "../../lib/siteLinks";
import styles from "./fence-installation.module.css";

export const metadata: Metadata = {
  title: "Fence Installation Ottawa | PVC, Chain-Link & Wood | Eco-Home Services",
  description:
    "Explore PVC, chain-link, wood, aluminum and other fence installation options from Eco-Home Services in Ottawa. Request a project estimate.",
};

const fenceTypes = [
  {
    name: "PVC fencing",
    description:
      "A low-maintenance option available in privacy, semi-private and picket styles, with matching gates.",
    image: "/img/Interlock.jpeg",
    alt: "Residential yard suitable for a PVC privacy fence",
  },
  {
    name: "Chain-link fencing",
    description:
      "A practical boundary option for yards, pets and utility areas, with gate configurations to suit the property.",
    image: "/img/Driveway.jpeg",
    alt: "Residential property boundary area for chain-link fencing",
  },
  {
    name: "Wood fencing",
    description:
      "A classic, adaptable fence style with privacy and layout options for different yards.",
    image: "/img/Home.jpg",
    alt: "Home and yard where a wood fence can complement the property",
  },
  {
    name: "Aluminum & other styles",
    description:
      "Explore ornamental aluminum, picket and other suitable options based on your goals and site conditions.",
    image: "/img/LawnCare.jpeg",
    alt: "Green residential yard with space for decorative fencing",
  },
];

const process = [
  ["Plan", "Discuss privacy, security, appearance, gates and how you use the yard."],
  ["Review", "We assess dimensions, access, slopes and other site conditions that affect the project."],
  ["Install", "Our team installs the agreed fence and gate scope using materials selected for your project."],
  ["Finish", "We review the completed work and share practical care guidance for the chosen materials."],
];

export default function FenceInstallationPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <Image
            src="/img/LawnCare.jpeg"
            alt="Landscaped residential yard"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Fence installation · Ottawa</p>
            <h1>A fence that fits your home and the way you live.</h1>
            <p>
              From low-maintenance PVC to chain-link, wood and more, Eco-Home
              Services helps plan and install fencing for your property.
            </p>
            <div className={styles.heroActions}>
              <Link href="/project-estimate/fence-installation">Build a fence estimate</Link>
              <a href="tel:+13433140177">Call or text 343-314-0177</a>
            </div>
          </div>
        </section>

        <section className={styles.intro}>
          <div>
            <p className={styles.sectionEyebrow}>Fence styles & materials</p>
            <h2>Choose the right balance of privacy, durability and style.</h2>
          </div>
          <p>
            Every property has different needs. We can discuss fence material,
            height, layout and gates, then confirm what is appropriate for your
            site and project scope. Material selection, availability and
            installation details are reviewed as part of your estimate.
          </p>
        </section>

        <section className={styles.fenceGrid} aria-label="Fence options">
          {fenceTypes.map((fence) => (
            <article key={fence.name}>
              <div className={styles.fenceImage}>
                <Image src={fence.image} alt={fence.alt} fill sizes="(max-width: 700px) 100vw, 50vw" />
              </div>
              <div className={styles.fenceBody}>
                <h3>{fence.name}</h3>
                <p>{fence.description}</p>
              </div>
            </article>
          ))}
        </section>

        <section className={styles.details}>
          <div className={styles.detailsIntro}>
            <p className={styles.sectionEyebrow}>A considered installation</p>
            <h2>From the first measurements to the finishing details.</h2>
            <p>
              Fence estimates depend on dimensions, material, gates, access,
              terrain and existing site conditions. We&apos;ll review the project
              details with you before confirming the scope and pricing.
            </p>
          </div>
          <ol>
            {process.map(([title, description], index) => (
              <li key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{title}</strong>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.estimate}>
          <div>
            <p className={styles.sectionEyebrow}>Get started</p>
            <h2>Let&apos;s plan your fence project.</h2>
            <p>
              Share your approximate fence length, preferred material, gate
              requirements, location and timing. Photos can help us understand
              the property and prepare the next steps.
            </p>
          </div>
          <Link href="/project-estimate/fence-installation">Build your estimate</Link>
        </section>

        <section className={styles.serviceArea}>
          <h2>Serving Ottawa and surrounding communities.</h2>
          <p>Including Kanata, Barrhaven, Orléans, Nepean and nearby areas. Project availability depends on location, material and schedule.</p>
        </section>
      </main>
      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Fence installation · PVC · Chain-link · Wood · Aluminum</span>
        <Link href="/">Eco-Home Services home</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
