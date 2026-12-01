import type { Metadata } from "next";
import Link from "next/link";
import { googleBusinessProfileUrl } from "../../lib/siteLinks";
import styles from "./blog.module.css";

export const metadata: Metadata = {
  title: "Home & Moving Tips | Eco-Home Services Ottawa",
  description:
    "Practical moving, painting, sod, fencing and interlock tips for Ottawa homeowners.",
};

const guides = [
  {
    category: "Moving",
    id: "moving-day-checklist",
    title: "10 Ways to Prepare for a Smoother Moving Day",
    summary: "Organize boxes, access, furniture and essentials before the crew arrives.",
    detail:
      "Confirm elevator and loading access, label boxes by room, set aside daily essentials, and share large or fragile items with your moving crew in advance.",
  },
  {
    category: "Painting",
    id: "prepare-home-for-painting",
    title: "How to Prepare Your Home for Interior Painting",
    summary: "Protect belongings and help your painting project start efficiently.",
    detail:
      "Clear small items from the work area, identify surfaces that need special attention, and discuss furniture, access and colour choices before work begins.",
  },
  {
    category: "Sod",
    id: "new-sod-care",
    title: "How to Care for Newly Installed Sod",
    summary: "Watering, foot traffic and first-mowing guidance for a better start.",
    detail:
      "New sod needs consistent moisture while roots establish. Follow the watering plan provided for your project and limit foot traffic until the lawn is rooted.",
  },
  {
    category: "Fencing",
    id: "choosing-pvc-fence",
    title: "Choosing the Right PVC Fence for Your Yard",
    summary: "Compare privacy, semi-private, picket and gate options.",
    detail:
      "Think about privacy, property lines, gate access, maintenance and the way you use the yard before choosing a fence style and layout.",
  },
  {
    category: "Interlock",
    id: "prepare-for-interlock",
    title: "What to Consider Before an Interlock Project",
    summary: "Think through drainage, access, materials and how the area will be used.",
    detail:
      "Consider surface use, drainage, access for excavation, desired patterns and how the new patio or walkway should connect to the rest of your property.",
  },
];

export default function BlogPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <Link className={styles.backLink} href="/">
          ← Eco-Home Services
        </Link>
        <p>Tips from Eco-Home Services</p>
        <h1>Plan your next move or home project with confidence.</h1>
        <span>
          Practical guidance for Ottawa homeowners, movers, landlords and
          property managers.
        </span>
      </header>
      <section className={styles.guides} aria-label="Home and moving guides">
        {guides.map((guide) => (
          <article className={styles.guideCard} id={guide.id} key={guide.id}>
            <span>{guide.category}</span>
            <h2>{guide.title}</h2>
            <p>{guide.summary}</p>
            <details>
              <summary>Read the guide</summary>
              <p>{guide.detail}</p>
            </details>
          </article>
        ))}
      </section>
      <footer className={styles.footer}>
        <Link href="/#contact">Request a project estimate →</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <span>Ottawa, Gatineau and surrounding communities</span>
      </footer>
    </main>
  );
}
