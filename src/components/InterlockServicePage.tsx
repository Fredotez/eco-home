"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { googleBusinessProfileUrl } from "../lib/siteLinks";
import { useQuoteCart } from "../lib/quoteCart";
import pageStyles from "../app/moving/moving.module.css";
import styles from "../app/interlock/interlock.module.css";

const includedServices = [
  "Patios, walkways and front entrances",
  "Excavation and compacted base preparation",
  "Grading and drainage planning",
  "Interlock surface cleaning",
  "Polymeric joint-sand replacement",
  "Matte, satin and colour-enhancing sealer options",
];

const processSteps = [
  {
    title: "Review",
    description:
      "We measure the area and assess access, grade, drainage and the existing surface.",
  },
  {
    title: "Prepare",
    description:
      "New installations receive the required excavation and base; sealing projects receive surface-specific cleaning and preparation.",
  },
  {
    title: "Install or restore",
    description:
      "Pavers are installed, or existing surfaces are re-sanded and prepared for the selected sealer.",
  },
  {
    title: "Finish",
    description:
      "We complete jointing or sealing, review the surface and provide project-specific care guidance.",
  },
];

const commonQuestions = [
  {
    question: "Why is base preparation important?",
    answer:
      "The base supports the pavers and helps reduce settling and movement through freeze-thaw cycles.",
  },
  {
    question: "Is the $25 installation price guaranteed?",
    answer:
      "It is a starting installation price. Materials, access, excavation, pattern and site conditions affect the final quote. Sealing is quoted separately.",
  },
  {
    question: "Can older pavers be cleaned and sealed?",
    answer:
      "Often, yes. We first review stains, joint condition, drainage, previous coatings and damaged areas that may need attention.",
  },
  {
    question: "Can you combine interlock with sod or fencing?",
    answer:
      "Yes. These services can be coordinated as one outdoor project.",
  },
  {
    question: "How often should interlock be resealed?",
    answer:
      "Timing depends on the product, traffic, sun, winter exposure, maintenance and the condition of the existing coating. We assess the surface before recommending a new application.",
  },
  {
    question: "Will sealing completely prevent weeds or ants?",
    answer:
      "No treatment eliminates them permanently. Proper joint preparation and sealing can help reduce joint-sand loss and make the surface less inviting.",
  },
  {
    question: "Can newly installed pavers be sealed immediately?",
    answer:
      "Not always. Paver type, efflorescence, moisture, weather and manufacturer guidance can affect the appropriate waiting period.",
  },
  {
    question: "When can the surface be used again?",
    answer:
      "Foot and vehicle cure times depend on the selected product, temperature and weather. We provide specific instructions for your project.",
  },
];

const sealingBenefits = [
  {
    number: "01",
    title: "Surface protection",
    description:
      "Help reduce the effect of everyday stains, moisture, road salt and seasonal exposure on eligible pavers.",
  },
  {
    number: "02",
    title: "Joint stability",
    description:
      "Fresh joint sand can help stabilize pavers and reduce sand loss, ant activity and unwanted growth between joints.",
  },
  {
    number: "03",
    title: "Refreshed appearance",
    description:
      "Choose a natural or colour-enhancing finish based on the paver type, condition and look you want.",
  },
];

const sealingSteps = [
  {
    title: "Inspect",
    description:
      "Review the paver condition, joint depth, stains, repairs and existing sealer.",
  },
  {
    title: "Clean",
    description:
      "Remove surface dirt and prepare the pavers and joints for the agreed treatment.",
  },
  {
    title: "Re-sand",
    description:
      "Replace eligible joint material where required and allow conditions to become suitable for sealing.",
  },
  {
    title: "Seal",
    description:
      "Apply the selected finish under suitable weather conditions and provide cure-time guidance.",
  },
];

const sealingOptions = [
  {
    label: "Surface refresh",
    name: "Clean & Seal",
    description:
      "For eligible pavers with stable joints that primarily need cleaning and renewed surface protection.",
  },
  {
    label: "Complete maintenance",
    name: "Clean, Re-sand & Seal",
    description:
      "A more complete service for pavers that need surface cleaning, joint-sand renewal and a selected finish.",
    featured: true,
  },
  {
    label: "Detailed preparation",
    name: "Restore & Seal",
    description:
      "For projects requiring added stain attention, minor preparation or assessment before cleaning and sealing.",
  },
];

const sealerFinishes = [
  {
    name: "Natural matte",
    description:
      "A lower-sheen finish intended to preserve a more natural paver appearance.",
  },
  {
    name: "Colour-enhancing satin",
    description:
      "A balanced finish that can enrich paver colour with moderate sheen.",
  },
  {
    name: "Wet-look gloss",
    description:
      "A higher-sheen option for eligible pavers when a deeper, richer appearance is preferred.",
  },
];

const quoteFactors = [
  "Square footage and site access",
  "Current paver and joint condition",
  "Cleaning and stain-treatment requirements",
  "Joint-sand replacement",
  "Previous coatings or sealer",
  "Selected finish and product requirements",
  "Repairs needed before sealing",
  "Weather and drying conditions",
];

type QuoteForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: string;
  finish: string;
  details: string;
  area: string;
};

export function InterlockServicePage() {
  const { addProject } = useQuoteCart();
  const [form, setForm] = useState<QuoteForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "Interlock installation",
    finish: "Natural matte",
    details: "",
    area: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cartMessage, setCartMessage] = useState("");

  const area = Number(form.area);
  const installEstimate =
    form.service === "Interlock installation" &&
    Number.isFinite(area) &&
    area > 0
      ? area * 25
      : null;

  function chooseTreatment(service: string) {
    setForm((current) => ({ ...current, service }));
    setCartMessage("");
    document.getElementById("quote")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  function addInterlockToCart() {
    const isInstallation = form.service === "Interlock installation";
    if (isInstallation && (!Number.isFinite(area) || area <= 0)) {
      setError("Enter the approximate project area to calculate a starting estimate.");
      return;
    }

    addProject({
      service: "Interlock Installation & Paver Sealing",
      estimate: installEstimate === null
        ? undefined
        : `${new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(installEstimate)} starting estimate before HST`,
      details: [
        `Requested work: ${form.service}.`,
        isInstallation ? `Approximate area: ${area} sq. ft.` : "",
        `Preferred finish: ${form.finish}.`,
        form.details.trim() ? `Project details: ${form.details.trim()}` : "",
        installEstimate === null ? "Custom pricing to be confirmed after site review." : "Installation pricing starts at $25 per sq. ft.; final pricing depends on scope and site conditions.",
      ].filter(Boolean).join("\n"),
    });
    setCartMessage("Added to your quote cart. Continue adding projects or submit your combined request from the cart.");
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSending(true);

    const message = [
      `Requested service: ${form.service}`,
      form.area ? `Approximate installation area: ${form.area} sq. ft.` : "",
      `Preferred sealer finish: ${form.finish}`,
      form.details.trim(),
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          service: "Interlock Installation & Paver Sealing",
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
    <div className={pageStyles.page} id="top">
      <div className={pageStyles.utilityBar}>
        <span>Serving Ottawa, Gatineau and surrounding communities</span>
        <div>
          <a href="tel:+13433140177">343-314-0177</a>
          <a href="mailto:info@ecohomeservices.ca">info@ecohomeservices.ca</a>
        </div>
      </div>

      <header className={pageStyles.header}>
        <Link
          className={pageStyles.brand}
          href="/"
          aria-label="Eco-Home Services home"
        >
          <Image
            src="/img/Logo-Reference.png"
            alt="Eco-Home Services"
            width={160}
            height={66}
          />
        </Link>
        <nav className={pageStyles.navigation} aria-label="Main navigation">
          <Link href="/#services">All Services</Link>
          <a href="#included">Interlock Services</a>
          <a href="#quote">Get a Quote</a>
        </nav>
        <a className={pageStyles.headerButton} href="tel:+13433140177">
          Call Now
        </a>
      </header>

      <main>
        <section className={pageStyles.hero}>
          <Image
            src="/img/Interlock-Hero.png"
            alt="Finished interlock paver driveway at a brick Ottawa home"
            fill
            priority
            sizes="100vw"
            className={pageStyles.heroImage}
          />
          <div className={pageStyles.heroShade} />
          <div className={pageStyles.heroContent}>
            <p className={pageStyles.eyebrow}>
              Installation, cleaning, re-sanding and sealing
            </p>
            <h1>Interlock Installation &amp; Paver Sealing</h1>
            <p className={pageStyles.heroTagline}>
              Build it properly. Refresh it carefully. Protect it for Ottawa
              conditions.
            </p>
            <div className={pageStyles.heroActions}>
              <a className={pageStyles.button} href="#quote">
                Request a Quote
              </a>
              <a
                className={pageStyles.buttonOutline}
                href="tel:+13433140177"
              >
                Call 343-314-0177
              </a>
            </div>
          </div>
        </section>

        <section className={pageStyles.summary}>
          <div className={pageStyles.summaryCopy}>
            <p className={pageStyles.eyebrowDark}>About this service</p>
            <h2>Professional help planned around your property.</h2>
            <p>
              We install patios, walkways and entrances with careful base
              preparation, and help maintain existing interlock through
              cleaning, joint re-sanding and paver sealing suited to the
              surface and condition.
            </p>
          </div>
          <aside className={pageStyles.basePrice}>
            <span>Pricing</span>
            <strong>Installation from $25/sq. ft.</strong>
            <p>
              Paver sealing and restoration are quoted after a surface
              assessment
            </p>
          </aside>
        </section>

        <section className={styles.sealingShowcase}>
          <div className={styles.sealingIntro}>
            <div>
              <p className={pageStyles.eyebrowDark}>Paver sealing Ottawa</p>
              <h2>
                Refresh the colour. Stabilize the joints. Protect the surface.
              </h2>
            </div>
            <div>
              <p>
                Interlock sealing is more than applying a finish. The surface
                must be assessed, cleaned and prepared so the joint sand and
                selected sealer can perform properly.
              </p>
              <a
                className={pageStyles.button}
                href="#quote"
                onClick={() =>
                  setForm((current) => ({
                    ...current,
                    service: "Clean, Re-sand & Seal",
                  }))
                }
              >
                Plan My Sealing Project
              </a>
            </div>
          </div>
          <div className={styles.benefitGrid}>
            {sealingBenefits.map((benefit) => (
              <article key={benefit.number}>
                <span>{benefit.number}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>

          <div className={styles.sealingProcess}>
            <div className={styles.sealingProcessIntro}>
              <p className={pageStyles.eyebrow}>Our sealing process</p>
              <h2>Clean, re-sand and seal—with preparation first.</h2>
              <p>
                The exact scope is confirmed after we inspect the pavers,
                joints, stains, drainage and any previous coating.
              </p>
            </div>
            <ol className={styles.sealingSteps}>
              {sealingSteps.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.optionsHeading}>
            <div>
              <p className={pageStyles.eyebrowDark}>Service options</p>
              <h2>Match the treatment to the surface.</h2>
            </div>
            <p>
              Paver age, condition, previous coatings and the result you want
              determine the recommended preparation and finish.
            </p>
          </div>
          <div className={styles.optionsGrid}>
            {sealingOptions.map((option) => (
              <article
                key={option.name}
                className={
                  option.featured ? styles.featuredOption : styles.optionCard
                }
              >
                <span>{option.label}</span>
                <h3>{option.name}</h3>
                <p>{option.description}</p>
                <button
                  type="button"
                  onClick={() => chooseTreatment(option.name)}
                >
                  Get a quote
                </button>
              </article>
            ))}
          </div>
          <div className={styles.finishesGrid}>
            {sealerFinishes.map((finish) => (
              <div key={finish.name}>
                <span>{finish.name}</span>
                <p>{finish.description}</p>
              </div>
            ))}
          </div>

          <div className={styles.costFactors}>
            <h2>What affects your sealing quote?</h2>
            <ul>
              {quoteFactors.map((factor) => (
                <li key={factor}>{factor}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={pageStyles.included} id="included">
          <div>
            <p className={pageStyles.eyebrowDark}>What we can include</p>
            <h2>A service built around your property.</h2>
          </div>
          <ul className={pageStyles.includedList}>
            {includedServices.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className={pageStyles.process}>
          <div className={pageStyles.processHeading}>
            <p className={pageStyles.eyebrowDark}>How it works</p>
            <h2>Clear steps from quote to completion.</h2>
          </div>
          <ol className={pageStyles.processList}>
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className={pageStyles.stepNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={pageStyles.faq}>
          <div className={pageStyles.faqHeading}>
            <p className={pageStyles.eyebrowDark}>Common questions</p>
            <h2>Helpful answers before you book.</h2>
          </div>
          <div className={pageStyles.faqList}>
            {commonQuestions.map((item) => (
              <details key={item.question} className={pageStyles.faqItem}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={pageStyles.quoteSection} id="quote">
          <div className={pageStyles.quoteIntro}>
            <p className={pageStyles.eyebrow}>Request an estimate</p>
            <h2>
              Tell us about your <span>interlock project.</span>
            </h2>
            <p>
              Photos, measurements, access details and preferred timing help us
              prepare a useful first response.
            </p>
            <div className={pageStyles.quoteContact}>
              <a href="tel:+13433140177">343-314-0177</a>
              <a href="mailto:info@ecohomeservices.ca">
                info@ecohomeservices.ca
              </a>
            </div>
          </div>

          <form className={pageStyles.quoteForm} onSubmit={handleSubmit}>
            <h3>Request an interlock estimate</h3>
            <div className={pageStyles.formGrid}>
              <label>
                First name
                <input
                  autoComplete="given-name"
                  required
                  value={form.firstName}
                  onChange={(event) =>
                    setForm({ ...form, firstName: event.target.value })
                  }
                />
              </label>
              <label>
                Last name
                <input
                  autoComplete="family-name"
                  required
                  value={form.lastName}
                  onChange={(event) =>
                    setForm({ ...form, lastName: event.target.value })
                  }
                />
              </label>
              <label>
                Email
                <input
                  autoComplete="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(event) =>
                    setForm({ ...form, email: event.target.value })
                  }
                />
              </label>
              <label>
                Phone
                <input
                  autoComplete="tel"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(event) =>
                    setForm({ ...form, phone: event.target.value })
                  }
                />
              </label>
            </div>
            <label>
              Service
              <select
                value={form.service}
                onChange={(event) =>
                  setForm({ ...form, service: event.target.value })
                }
              >
                <option>Interlock installation</option>
                {sealingOptions.map((option) => (
                  <option key={option.name}>{option.name}</option>
                ))}
              </select>
            </label>
            {form.service === "Interlock installation" ? (
              <label>
                Approximate installation area (sq. ft.)
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={form.area}
                  onChange={(event) => {
                    setForm({ ...form, area: event.target.value });
                    setCartMessage("");
                  }}
                />
              </label>
            ) : null}
            {form.service === "Interlock installation" && installEstimate !== null ? (
              <p className={pageStyles.selectedPackage}>
                Starting estimate: <strong>{new Intl.NumberFormat("en-CA", { style: "currency", currency: "CAD", maximumFractionDigits: 0 }).format(installEstimate)}</strong> before HST, based on $25/sq. ft.
              </p>
            ) : null}
            <label>
              Preferred sealer finish
              <select
                value={form.finish}
                onChange={(event) =>
                  setForm({ ...form, finish: event.target.value })
                }
              >
                {sealerFinishes.map((finish) => (
                  <option key={finish.name}>{finish.name}</option>
                ))}
              </select>
            </label>
            <label>
              Project details (optional)
              <textarea
                rows={4}
                value={form.details}
                onChange={(event) =>
                  setForm({ ...form, details: event.target.value })
                }
              />
            </label>
            <button
              className={pageStyles.button}
              type="button"
              onClick={addInterlockToCart}
            >
              Add this project to quote cart
            </button>
            {cartMessage ? <p className={pageStyles.formSuccess} role="status">{cartMessage}</p> : null}
            <button
              className={pageStyles.button}
              type="submit"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? "Sending request..." : "Request my estimate"}
            </button>
            {error ? (
              <p className={pageStyles.formError} role="alert">
                {error}
              </p>
            ) : null}
            {submitted ? (
              <p className={pageStyles.formSuccess} role="status">
                Thanks! Your interlock estimate request was received.
              </p>
            ) : null}
          </form>
        </section>
      </main>

      <footer className={pageStyles.footer}>
        <Link className={pageStyles.brand} href="/" aria-label="Eco-Home Services home">
          <Image
            src="/img/Logo-Reference.png"
            alt=""
            width={140}
            height={58}
          />
        </Link>
        <p>Moving · Fencing · Interlock · Painting · Sod · Property Services</p>
        <p>Ottawa, Gatineau and surrounding communities</p>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
