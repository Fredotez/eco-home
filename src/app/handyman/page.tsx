import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeHeader } from "../../components/HomeHeader";
import { googleBusinessProfileUrl } from "../../lib/siteLinks";
import { HandymanBookingOptions } from "../../components/HandymanBookingOptions";
import styles from "./handyman.module.css";

export const metadata: Metadata = {
  title: "Handyman & Senior Home Assistance Ottawa | Eco-Home Services",
  description:
    "Book minor home repairs or practical, respectful senior home assistance in Ottawa. $95 per hour, two-hour minimum, with flexible booking options.",
};

const repairTasks = [
  {
    title: "Doors, cabinets & hardware",
    tasks: [
      "Fix squeaky or sticking doors",
      "Adjust door hinges, handles, cabinet doors and hinges",
      "Replace interior doorknobs, drawer slides and handles",
      "Install doorstops and weatherstripping",
    ],
  },
  {
    title: "Walls & interior maintenance",
    tasks: [
      "Patch small drywall holes and minor wall cracks",
      "Fill nail and screw holes; touch up wall paint",
      "Repair loose baseboards and trim",
      "Recaulk bathtubs, showers and countertops; minor grout touch-ups",
    ],
  },
  {
    title: "Installation & assembly",
    tasks: [
      "Assemble beds, desks, tables, chairs and small storage organizers",
      "Install shelves, curtain rods, blinds and window coverings",
      "Hang mirrors, artwork and picture frames",
      "Mount standard televisions",
    ],
  },
  {
    title: "Other minor repairs",
    tasks: [
      "Replace window screens and install door sweeps",
      "Fix loose flooring transition strips and tighten loose furniture",
      "Replace toilet seats and install bathroom accessories",
      "Repair minor fence and gate hardware",
    ],
  },
];

const seniorTasks = [
  {
    title: "Home safety & accessibility",
    tasks: [
      "Install properly anchored grab bars and tighten existing handrails",
      "Install non-slip stair treads and lever handles",
      "Set up battery-powered motion lights",
      "Secure loose rugs, floor mats and furniture with anti-tip anchors",
      "Adjust shelf heights and identify simple trip hazards",
    ],
  },
  {
    title: "Everyday household assistance",
    tasks: [
      "Replace reachable light bulbs and smoke alarm batteries; test alarms",
      "Change accessible air filters",
      "Move or rearrange light furniture",
      "Assemble small furniture and hang pictures or decorations",
      "Install curtains and blinds; organize closets and storage",
      "Set up basic household equipment",
    ],
  },
  {
    title: "Seasonal home assistance",
    tasks: [
      "Set up or store patio furniture",
      "Replace window screens and install draft prevention materials",
      "Prepare accessible outdoor items for winter",
      "Perform basic seasonal home maintenance checks",
      "Set up or store seasonal decorations",
    ],
  },
];

const bookingOptions = [
  { name: "Eco Quick Help", duration: "2 hours", price: "$190" },
  { name: "Eco Home Assistance", duration: "3 hours", price: "$285" },
  { name: "Eco Half-Day Help", duration: "4 hours", price: "$380" },
  { name: "Eco Full-Day Help", duration: "8 hours", price: "$760" },
];

function TaskGroup({ title, tasks }: { title: string; tasks: string[] }) {
  return (
    <article className={styles.taskGroup}>
      <h3>{title}</h3>
      <ul>
        {tasks.map((task) => <li key={task}>{task}</li>)}
      </ul>
    </article>
  );
}

export default function HandymanPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <Image
            src="/img/Repairs.jpg"
            alt="Handyman completing a small home repair"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Eco-Home Services · Handyman division</p>
            <h1>Practical help for the things that make a house feel like home.</h1>
            <p>
              Book minor home repairs or respectful, everyday assistance for
              older adults—with straightforward hourly pricing and flexible visits.
            </p>
            <div className={styles.heroActions}>
              <a href="tel:+13433140177">Call or text 343-314-0177</a>
              <Link href="/#contact">Request a visit</Link>
            </div>
            <strong>$95 per hour · 2-hour minimum ($190)</strong>
          </div>
        </section>

        <section className={styles.pricingIntro}>
          <div>
            <p className={styles.sectionEyebrow}>Simple, transparent pricing</p>
            <h2>One rate for both service categories.</h2>
          </div>
          <p>
            All bookings can include multiple eligible tasks within the scheduled
            time. After the 2-hour minimum, additional time is billed in
            30-minute increments. Materials and HST are extra.
          </p>
        </section>

        <section className={styles.category} id="simple-repairs">
          <div className={styles.categoryHeading}>
            <p className={styles.sectionEyebrow}>01 · Simple home repairs</p>
            <h2>Minor repairs, adjustments and installations.</h2>
            <p>
              Get help with everyday household fixes that do not require major
              renovation work or a regulated trade.
            </p>
          </div>
          <div className={styles.taskGrid}>
            {repairTasks.map((group) => (
              <TaskGroup key={group.title} {...group} />
            ))}
          </div>
        </section>

        <section className={`${styles.category} ${styles.seniorCategory}`} id="senior-assistance">
          <div className={styles.categoryHeading}>
            <p className={styles.sectionEyebrow}>02 · Senior home assistance</p>
            <h2>Respectful help to make home easier to manage.</h2>
            <p>
              Practical assistance with everyday household tasks, minor repairs
              and simple improvements that can make a home easier to navigate.
              This is not medical or personal care.
            </p>
          </div>
          <div className={styles.taskGrid}>
            {seniorTasks.map((group) => (
              <TaskGroup key={group.title} {...group} />
            ))}
          </div>
          <aside className={styles.safetyNotice}>
            <strong>Safety comes first.</strong> Safety-critical installations
            are assessed for suitable products and proper anchoring. Staff do
            not provide lifting, transfers, medical assistance or personal care.
          </aside>
        </section>

        <section className={styles.bookingSection} id="bookings">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Choose your visit</p>
            <h2>Flexible booking options.</h2>
            <p>Every option uses the same $95 hourly rate.</p>
          </div>
          <HandymanBookingOptions options={bookingOptions} featuredClass={styles.featuredBooking} />
          <p className={styles.recurringNote}>
            For senior clients, monthly or quarterly visits are available at the
            same hourly rate, with a two-hour minimum per visit. Predictable
            scheduling without a subscription.
          </p>
        </section>

        <section className={styles.boundaryNote}>
          <p className={styles.sectionEyebrow}>A clear scope for every visit</p>
          <h2>Small home tasks, handled with care.</h2>
          <p>
            This service is for minor repairs and practical household assistance,
            not major renovations or regulated trade work. We&apos;ll review the
            task and confirm it is appropriate before booking.
          </p>
          <a href="tel:+13433140177">Call or text 343-314-0177</a>
        </section>
      </main>
      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Handyman repairs · Senior home assistance</span>
        <Link href="/">Eco-Home Services home</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
