"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "../app/moving/moving.module.css";

type CrewPackage = {
  rank: string;
  name: string;
  badge?: string;
  description: string;
  rates: [string, string, string];
};

const crewPackages: CrewPackage[] = [
  {
    rank: "Rank 1",
    name: "Maple Rookies",
    description:
      "Straightforward, no-frills moving support for customers who need reliable loading, transportation and unloading.",
    rates: ["$120", "$180", "$240"],
  },
  {
    rank: "Rank 2",
    name: "Maple Pros",
    badge: "Best Value",
    description:
      "Trained professionals with furniture assembly, packing support and skilled handling included in the service level.",
    rates: ["$145", "$205", "$265"],
  },
  {
    rank: "Rank 3",
    name: "Maple All-Stars",
    description:
      "Top-performing movers with unpacking, minor furniture repair options and complete home setup support.",
    rates: ["$190", "$250", "$310"],
  },
  {
    rank: "Rank 4",
    name: "Maple League",
    description:
      "White-glove moving support for luxury handling, detailed placement and the highest level of service.",
    rates: ["$260", "$320", "$380"],
  },
];

const includedServices = [
  "Residential and commercial moving",
  "Apartment, condo and house moves",
  "Furniture wrapping and protection",
  "Assembly and disassembly",
  "Loading, unloading and placement",
  "Packing and unpacking options",
];

const movingSteps = [
  {
    title: "Plan",
    description: "We confirm addresses, access, parking, inventory and timing.",
  },
  {
    title: "Protect",
    description: "Furniture is wrapped and the move path is prepared.",
  },
  {
    title: "Move",
    description: "Your crew loads, transports and unloads with care.",
  },
  {
    title: "Set up",
    description:
      "Items are placed where requested and furniture can be reassembled.",
  },
];

const movingQuestions = [
  {
    question: "What does the hourly rate include?",
    answer:
      "The starting rate covers two movers. The truck fee and special requirements are confirmed in your quote.",
  },
  {
    question: "Can you help with packing?",
    answer:
      "Yes. Packing, unpacking and moving-supply coordination can be added.",
  },
  {
    question: "Do you move specialty items?",
    answer:
      "Tell us about pianos, safes, artwork or high-value items so we can confirm the right crew and equipment.",
  },
];

export function MovingServicePage() {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);
  const [moverCount, setMoverCount] = useState("2");
  const [contact, setContact] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    details: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCrew = crewPackages.find(
    (crew) => crew.name === selectedPackage,
  );
  const selectedRate = selectedCrew?.rates[Number(moverCount) - 2];

  function choosePackage(name: string) {
    setSelectedPackage(name);
    document.getElementById("quote")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSending(true);

    const packageDetails = selectedCrew
      ? `Selected crew: ${selectedCrew.name}; ${moverCount} movers at ${selectedRate}/hour.`
      : "No crew package selected yet.";
    const message = [packageDetails, contact.details.trim()]
      .filter(Boolean)
      .join("\n\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
          phone: contact.phone,
          service: selectedCrew
            ? `Professional Moving Services - ${selectedCrew.name} (${moverCount} movers)`
            : "Professional Moving Services",
          message,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data?.error || "We could not send your request. Please try again.");
        return;
      }

      setSubmitted(true);
    } catch {
      setError("An unexpected error occurred. Please try again later.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className={styles.page} id="top">
      <div className={styles.utilityBar}>
        <span>Serving Ottawa, Gatineau and surrounding communities</span>
        <div>
          <a href="tel:+13433140177">343-314-0177</a>
          <a href="mailto:info@ecohomeservices.ca">info@ecohomeservices.ca</a>
        </div>
      </div>

      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Eco-Home Services home">
          <Image
            src="/img/Logo-Green.png"
            alt="Eco-Home Services"
            width={64}
            height={64}
          />
          <span>
            <strong>ECO-HOME</strong>
            <small>SERVICES</small>
          </span>
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link href="/#services">All Services</Link>
          <a href="#included">Moving Services</a>
          <a href="#quote">Get a Quote</a>
        </nav>
        <a className={styles.headerButton} href="tel:+13433140177">
          Call Now
        </a>
      </header>

      <main>
        <section className={styles.hero}>
          <Image
            src="/img/Moving-Hero.png"
            alt="Eco-Home Services moving truck outside a warehouse"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroShade} />
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Maple Movers by Eco-Home Services</p>
            <h1>Professional Moving Services</h1>
            <p className={styles.heroTagline}>
              A smoother move from the first box to the final setup.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.button} href="#quote">
                Request a Quote
              </a>
              <a className={styles.buttonOutline} href="tel:+13433140177">
                Call 343-314-0177
              </a>
            </div>
          </div>
        </section>

        <section className={styles.summary}>
          <div className={styles.summaryCopy}>
            <p className={styles.eyebrowDark}>About this service</p>
            <h2>Professional help planned around your move.</h2>
            <p>
              Our professional crews protect your belongings, manage the heavy
              lifting and help set up your new space. Choose movers-only support
              or a more complete moving experience.
            </p>
          </div>
          <aside className={styles.basePrice}>
            <span>Starting price</span>
            <strong>$120/hour</strong>
            <p>Two movers · 3-hour minimum · truck fee additional</p>
          </aside>
        </section>

        <section className={styles.packages} aria-labelledby="packages-heading">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrowDark}>Maple Movers rank system</p>
              <h2 id="packages-heading">
                Choose the crew level that fits your move.
              </h2>
            </div>
            <p>
              Every rank is available with two, three or four movers. Moving
              services have a three-hour minimum, and the selected truck fee is
              additional.
            </p>
          </div>

          <div className={styles.packageGrid}>
            {crewPackages.map((crew) => (
              <article
                key={crew.name}
                className={`${styles.packageCard} ${
                  crew.badge ? styles.featuredPackage : ""
                }`}
              >
                <div className={styles.packageTopline}>
                  <span>{crew.rank}</span>
                  {"badge" in crew ? (
                    <b className={styles.bestValue}>{crew.badge}</b>
                  ) : null}
                </div>
                <h3>{crew.name}</h3>
                <p className={styles.packageDescription}>{crew.description}</p>
                <div className={styles.rateList}>
                  {crew.rates.map((rate, index) => (
                    <div key={rate}>
                      <span>{index + 2} movers</span>
                      <strong>{rate}/hr</strong>
                    </div>
                  ))}
                </div>
                <button
                  className={styles.packageButton}
                  type="button"
                  onClick={() => choosePackage(crew.name)}
                >
                  Estimate this package
                </button>
              </article>
            ))}
          </div>
          <p className={styles.packageNote}>
            Hourly rates shown before the truck fee, applicable add-ons and HST.
            Your written quote confirms the crew, truck, scope and final pricing.
          </p>
        </section>

        <section className={styles.included} id="included">
          <div>
            <p className={styles.eyebrowDark}>What we can include</p>
            <h2>A service built around your move.</h2>
          </div>
          <ul className={styles.includedList}>
            {includedServices.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.process}>
          <div className={styles.processHeading}>
            <p className={styles.eyebrowDark}>How it works</p>
            <h2>Clear steps from quote to completion.</h2>
          </div>
          <ol className={styles.processList}>
            {movingSteps.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.faq}>
          <div className={styles.faqHeading}>
            <p className={styles.eyebrowDark}>Common questions</p>
            <h2>Helpful answers before you book.</h2>
          </div>
          <div className={styles.faqList}>
            {movingQuestions.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.quoteSection} id="quote">
          <div className={styles.quoteIntro}>
            <p className={styles.eyebrow}>Request an estimate</p>
            <h2>
              Tell us about your <span>moving project.</span>
            </h2>
            <p>
              Photos, measurements, access details and preferred timing help us
              prepare a useful first response.
            </p>
            <div className={styles.quoteContact}>
              <a href="tel:+13433140177">343-314-0177</a>
              <a href="mailto:info@ecohomeservices.ca">
                info@ecohomeservices.ca
              </a>
            </div>
          </div>

          <form className={styles.quoteForm} onSubmit={handleSubmit}>
            <h3>Request your moving quote</h3>
            {selectedCrew ? (
              <p className={styles.selectedPackage}>
                Selected package: <strong>{selectedCrew.name}</strong>
              </p>
            ) : (
              <p className={styles.formHint}>
                Choose a crew package above or ask us for a recommendation.
              </p>
            )}
            <div className={styles.formGrid}>
              <label>
                First name
                <input
                  autoComplete="given-name"
                  required
                  value={contact.firstName}
                  onChange={(event) =>
                    setContact({ ...contact, firstName: event.target.value })
                  }
                />
              </label>
              <label>
                Last name
                <input
                  autoComplete="family-name"
                  required
                  value={contact.lastName}
                  onChange={(event) =>
                    setContact({ ...contact, lastName: event.target.value })
                  }
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  type="email"
                  required
                  value={contact.email}
                  onChange={(event) =>
                    setContact({ ...contact, email: event.target.value })
                  }
                />
              </label>
              <label>
                Phone
                <input
                  autoComplete="tel"
                  type="tel"
                  required
                  value={contact.phone}
                  onChange={(event) =>
                    setContact({ ...contact, phone: event.target.value })
                  }
                />
              </label>
            </div>
            <label>
              Number of movers
              <select
                value={moverCount}
                onChange={(event) => setMoverCount(event.target.value)}
              >
                <option value="2">2 movers</option>
                <option value="3">3 movers</option>
                <option value="4">4 movers</option>
              </select>
            </label>
            {selectedCrew && selectedRate ? (
              <p className={styles.rateSummary}>
                {moverCount} movers with {selectedCrew.name}:{" "}
                <strong>{selectedRate}/hour</strong>
              </p>
            ) : null}
            <label>
              Move details, timing or special items
              <textarea
                rows={4}
                value={contact.details}
                onChange={(event) =>
                  setContact({ ...contact, details: event.target.value })
                }
              />
            </label>
            <button
              className={styles.button}
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? "Sending request..." : "Request my estimate"}
            </button>
            {error ? (
              <p className={styles.formError} role="alert">
                {error}
              </p>
            ) : null}
            {submitted ? (
              <p className={styles.formSuccess} role="status">
                Thanks! Your moving estimate request was received.
              </p>
            ) : null}
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link className={styles.brand} href="/" aria-label="Eco-Home Services home">
          <Image
            src="/img/Logo-Green.png"
            alt=""
            width={48}
            height={48}
          />
          <span>
            <strong>ECO-HOME</strong>
            <small>SERVICES</small>
          </span>
        </Link>
        <p>Moving · Fencing · Interlock · Painting · Sod · Property Services</p>
        <p>Ottawa, Gatineau and surrounding communities</p>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
