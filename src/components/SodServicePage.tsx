"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type FormEvent } from "react";
import { HomeHeader } from "./HomeHeader";
import { useQuoteCart } from "../lib/quoteCart";
import { googleBusinessProfileUrl } from "../lib/siteLinks";
import styles from "../app/sod/sod.module.css";

const packages = [
  {
    name: "Eco Fresh Start",
    rate: 3.75,
    minimum: 1250,
    label: "Standard",
    description: "For dead lawns with reasonably healthy underlying soil.",
    features: [
      "Dead grass and surface root removal, with disposal",
      "Basic soil loosening and surface preparation",
      "Up to 1 inch of screened topsoil where needed",
      "Minor leveling and premium Kentucky bluegrass sod",
      "Installation, trimming, light rolling and care instructions",
    ],
  },
  {
    name: "Eco Complete Restoration",
    rate: 4.5,
    minimum: 1500,
    label: "Recommended",
    description: "For compacted soil and lawns needing more thorough preparation.",
    features: [
      "Everything in Eco Fresh Start",
      "Thorough turf and weed-root removal",
      "Compaction assessment and up to 2 inches of soil amendment",
      "Improved leveling, minor grading and soil conditioning",
      "Starter fertilizer as needed, 14-day follow-up and 30-day assessment",
    ],
  },
  {
    name: "Eco Signature Lawn Restoration",
    rate: 5.75,
    minimum: 2000,
    label: "Premium",
    description: "For repeated lawn failure or significant soil challenges.",
    features: [
      "Everything in Eco Complete Restoration",
      "Laboratory soil testing and deeper soil rehabilitation",
      "Up to 3 inches of topsoil or suitable amendments",
      "Mechanical decompaction, enhanced grading and compost-based improvement",
      "14-, 30- and 60-day visits plus a tailored lawn-care plan",
    ],
  },
] as const;

const addOnPrices = [
  ["Old lawn removal only", "$1.00–$1.75 / sq. ft."],
  ["Additional topsoil and spreading", "$0.75–$1.50 / sq. ft. / inch"],
  ["Heavy soil decompaction", "$0.50–$1.25 / sq. ft."],
  ["Soil laboratory analysis", "$125–$225"],
  ["Garden bed edging", "$6–$15 / linear ft."],
  ["New sod establishment care", "$249–$399"],
  ["Major grading, drainage or irrigation", "Custom quote"],
];

type ContactDetails = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    minimumFractionDigits: 2,
  }).format(value);
}

export function SodServicePage() {
  const { addProject } = useQuoteCart();
  const [area, setArea] = useState("1000");
  const [packageIndex, setPackageIndex] = useState(1);
  const [restrictedAccess, setRestrictedAccess] = useState(false);
  const [soilAmendment, setSoilAmendment] = useState(false);
  const [contact, setContact] = useState<ContactDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [consent, setConsent] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyMessage, setCopyMessage] = useState("");
  const [cartMessage, setCartMessage] = useState("");

  const estimate = useMemo(() => {
    const selectedPackage = packages[packageIndex];
    const squareFeet = Number(area);
    const packageTotal = Math.max(
      squareFeet * selectedPackage.rate,
      selectedPackage.minimum,
    );
    const accessFee = restrictedAccess ? 250 : 0;
    const amendmentAllowance = soilAmendment ? squareFeet * 0.75 : 0;
    const subtotal = packageTotal + accessFee + amendmentAllowance;

    return { subtotal, tax: subtotal * 0.13, total: subtotal * 1.13 };
  }, [area, packageIndex, restrictedAccess, soilAmendment]);

  function invalidateEstimate() {
    setQuoteSubmitted(false);
    setCopyMessage("");
    setCartMessage("");
  }

  function addSodEstimateToCart() {
    const squareFeet = Number(area);
    if (!Number.isSafeInteger(squareFeet) || squareFeet < 1) {
      setError("Enter a whole lawn area greater than zero.");
      return;
    }

    const selectedPackage = packages[packageIndex];
    addProject({
      service: "Sod Installation & Lawn Restoration",
      estimate: `${formatCurrency(estimate.subtotal)} before HST; ${formatCurrency(estimate.total)} with HST`,
      details: [
        `Lawn area: ${squareFeet.toLocaleString("en-CA")} sq. ft.`,
        `Package: ${selectedPackage.name}.`,
        `Access: ${restrictedAccess ? "Restricted backyard (+$250)" : "Easy access"}.`,
        `Additional soil amendment allowance: ${soilAmendment ? "Yes (+$0.75/sq. ft.)" : "No"}.`,
      ].join("\n"),
    });
    setCartMessage("Added to your quote cart. Continue adding projects or submit your combined request from the cart.");
    setError(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const squareFeet = Number(area);

    if (!Number.isSafeInteger(squareFeet) || squareFeet < 1) {
      setError("Enter a whole lawn area greater than zero.");
      return;
    }

    setIsSending(true);

    const selectedPackage = packages[packageIndex];
    const message = [
      "Sod installation estimate request",
      `Lawn area: ${squareFeet.toLocaleString("en-CA")} sq. ft.`,
      `Package: ${selectedPackage.name} ($${selectedPackage.rate.toFixed(2)}/sq. ft.; $${selectedPackage.minimum.toLocaleString("en-CA")} minimum)`,
      `Access: ${restrictedAccess ? "Restricted backyard (+$250)" : "Easy access"}`,
      `Additional soil amendment allowance: ${soilAmendment ? "Yes (+$0.75/sq. ft.)" : "No"}`,
      `Estimated total before HST: ${formatCurrency(estimate.subtotal)}`,
      `Estimated total with 13% HST: ${formatCurrency(estimate.total)}`,
    ].join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...contact,
          service: "Sod Installation & Lawn Restoration",
          message,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setError(data?.error || "We could not send your request. Please try again.");
        return;
      }

      setQuoteSubmitted(true);
    } catch {
      setError("We could not send your request. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  }

  async function copyEstimate() {
    const text = [
      "Eco-Home Services — Sod Installation Estimate",
      `Area: ${Number(area).toLocaleString("en-CA")} sq. ft.`,
      `Package: ${packages[packageIndex].name}`,
      `Estimated total before HST: ${formatCurrency(estimate.subtotal)}`,
      `Estimated total with 13% HST: ${formatCurrency(estimate.total)}`,
      "Illustrative estimate only; final pricing depends on site assessment.",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopyMessage("Estimate copied.");
    } catch {
      setCopyMessage("Copy is unavailable in this browser. You can select and copy the estimate.");
    }
  }

  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <Image
            src="/img/LawnCare.jpeg"
            alt="Healthy lawn after professional lawn care"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>Lawn installation &amp; restoration</p>
            <h1>Dead lawn? Let&apos;s start fresh.</h1>
            <p>
              Complete sod removal and lawn replacement in Ottawa—from diagnosing
              the problem and preparing the soil to installing fresh sod.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#estimator">Estimate your project</a>
              <a className={styles.secondaryButton} href="#packages">Explore packages</a>
            </div>
            <span className={styles.heroPrice}>Complete lawn replacement starting at $3.75 / sq. ft.</span>
          </div>
        </section>

        <section className={styles.intro}>
          <div>
            <p className={styles.sectionEyebrow}>A better foundation for new grass</p>
            <h2>More than new sod. A complete lawn reset.</h2>
          </div>
          <p>
            A lawn can struggle because of compaction, shade, drainage, drought or
            pests. We assess the site before replacement, prepare the soil for
            healthy roots, and explain the aftercare your new lawn needs.
          </p>
        </section>

        <section className={styles.process} aria-label="Lawn replacement process">
          {[
            ["01", "Assess & remove", "Review the lawn and site conditions, remove old turf and roots mechanically, and haul away debris."],
            ["02", "Prepare the soil", "Loosen compacted soil, improve topsoil where needed and create a smooth surface with suitable drainage."],
            ["03", "Install fresh sod", "Lay premium sod with tight seams, staggered joints, careful trimming and good soil contact."],
            ["04", "Establish & care", "Water promptly and get clear instructions for watering, mowing, foot traffic and follow-up."],
          ].map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </section>

        <section className={styles.packages} id="packages">
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Lawn replacement packages</p>
            <h2>Choose the right level of restoration.</h2>
            <p>Proposed pricing for accessible residential properties, before HST.</p>
          </div>
          <div className={styles.packageGrid}>
            {packages.map((item, index) => (
              <article
                className={index === 1 ? `${styles.packageCard} ${styles.recommended}` : styles.packageCard}
                key={item.name}
              >
                <span className={styles.packageLabel}>{item.label}</span>
                <h3>{item.name}</h3>
                <p className={styles.packageDescription}>{item.description}</p>
                <p className={styles.packagePrice}>
                  ${item.rate.toFixed(2)} <span>/ sq. ft.</span>
                </p>
                <p className={styles.minimum}>${item.minimum.toLocaleString("en-CA")} minimum project charge</p>
                <ul>
                  {item.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
                <a
                  className={index === 1 ? styles.packageButtonFeatured : styles.packageButton}
                  href="#estimator"
                  onClick={() => {
                    setPackageIndex(index);
                    invalidateEstimate();
                  }}
                >
                  Estimate this package
                </a>
              </article>
            ))}
          </div>
          <p className={styles.packageNote}>
            Topsoil quantities are allowances and do not replace an assessment of
            the finished soil profile. Delivery is included only within the local
            service radius and under normal access conditions. Structural drainage
            repairs and major regrading are quoted separately.
          </p>
        </section>

        <section className={styles.estimator} id="estimator">
          <div className={styles.estimatorIntro}>
            <p className={styles.sectionEyebrow}>Interactive sod calculator</p>
            <h2>Get a starting estimate for your lawn.</h2>
            <p>
              Enter the lawn area and choose your package to see a preliminary
              price. Add this project to your quote cart to combine it with other
              services, or request this estimate directly below.
            </p>
            <p className={styles.estimateDisclaimer}>
              Illustrative estimate only. Soil testing, excavation depth, drainage,
              disposal quantities and access may change the final quote.
            </p>
          </div>

          <div className={styles.calculatorCard}>
            <div className={styles.calculatorFields}>
              <label>
                Lawn area (sq. ft.)
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={area}
                  onChange={(event) => {
                    setArea(event.target.value);
                    invalidateEstimate();
                  }}
                />
              </label>
              <label>
                Replacement package
                <select
                  value={packageIndex}
                  onChange={(event) => {
                    setPackageIndex(Number(event.target.value));
                    invalidateEstimate();
                  }}
                >
                  {packages.map((item, index) => (
                    <option key={item.name} value={index}>
                      {item.name} — ${item.rate.toFixed(2)}/sq. ft.
                    </option>
                  ))}
                </select>
              </label>
              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={restrictedAccess}
                  onChange={(event) => {
                    setRestrictedAccess(event.target.checked);
                    invalidateEstimate();
                  }}
                />
                <span>Restricted backyard access <small>+$250</small></span>
              </label>
              <label className={styles.checkOption}>
                <input
                  type="checkbox"
                  checked={soilAmendment}
                  onChange={(event) => {
                    setSoilAmendment(event.target.checked);
                    invalidateEstimate();
                  }}
                />
                <span>Additional soil amendment allowance <small>+$0.75 / sq. ft.</small></span>
              </label>
            </div>

            <div className={styles.result} aria-live="polite">
              <p className={styles.resultLabel}>Estimated project total before HST</p>
              <strong>{formatCurrency(estimate.subtotal)}</strong>
              <p>Estimated total with 13% HST: <b>{formatCurrency(estimate.total)}</b></p>
              <button className={styles.copyButton} type="button" onClick={copyEstimate}>
                Copy estimate
              </button>
              <button className={styles.copyButton} type="button" onClick={addSodEstimateToCart}>
                Add this estimate to quote cart
              </button>
              <p className={styles.copyMessage} aria-live="polite">{copyMessage || cartMessage}</p>
            </div>

            {quoteSubmitted ? (
              <p className={styles.resultLabel} role="status">Thanks! Your estimate request was received.</p>
            ) : (
              <form className={styles.contactForm} onSubmit={handleSubmit}>
                <h3>Request your estimate directly</h3>
                <div className={styles.contactGrid}>
                  <label>
                    First name
                    <input
                      type="text"
                      autoComplete="given-name"
                      required
                      value={contact.firstName}
                      onChange={(event) => {
                        setContact({ ...contact, firstName: event.target.value });
                        invalidateEstimate();
                      }}
                    />
                  </label>
                  <label>
                    Last name
                    <input
                      type="text"
                      autoComplete="family-name"
                      required
                      value={contact.lastName}
                      onChange={(event) => {
                        setContact({ ...contact, lastName: event.target.value });
                        invalidateEstimate();
                      }}
                    />
                  </label>
                  <label>
                    Email
                    <input
                      type="email"
                      autoComplete="email"
                      required
                      value={contact.email}
                      onChange={(event) => {
                        setContact({ ...contact, email: event.target.value });
                        invalidateEstimate();
                      }}
                    />
                  </label>
                  <label>
                    Phone
                    <input
                      type="tel"
                      autoComplete="tel"
                      required
                      value={contact.phone}
                      onChange={(event) => {
                        setContact({ ...contact, phone: event.target.value });
                        invalidateEstimate();
                      }}
                    />
                  </label>
                </div>
                <label className={styles.consent}>
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                  />
                  I agree that Eco-Home Services may use my information to respond to this estimate request.
                </label>
                <button type="submit" className={styles.submitButton} disabled={isSending}>
                  {isSending ? "Sending request..." : "Get my estimate"}
                </button>
                {error ? <p className={styles.error} role="alert">{error}</p> : null}
                <p className={styles.privacyNote}>
                  Your project details will be sent securely to our quote team.
                </p>
              </form>
            )}
          </div>
        </section>

        <section className={styles.addOns}>
          <div className={styles.sectionHeading}>
            <p className={styles.sectionEyebrow}>Optional work</p>
            <h2>Additional lawn services.</h2>
            <p>These are for work outside your selected package, so included work is not charged twice.</p>
          </div>
          <dl>
            {addOnPrices.map(([service, price]) => (
              <div key={service}>
                <dt>{service}</dt>
                <dd>{price}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.ecoSection}>
          <div>
            <p className={styles.sectionEyebrow}>An eco-conscious approach</p>
            <h2>Understand the cause. Restore with care.</h2>
          </div>
          <ul>
            <li>Mechanical turf removal is the default; we reuse suitable soil where possible.</li>
            <li>We favor peat-free amendments and locally sourced sod where available.</li>
            <li>Shade, drainage or drought conditions may call for a different grass blend or groundcover.</li>
            <li>New sod needs proper watering and aftercare; establishment depends on site conditions.</li>
          </ul>
        </section>

        <section className={styles.serviceArea}>
          <h2>Serving Ottawa and surrounding communities.</h2>
          <p>Ottawa, Kanata, Barrhaven, Orléans, Nepean and nearby areas. Call or text <a href="tel:+13433140177">343-314-0177</a> to discuss your lawn.</p>
          <Link href="/#contact">Contact Eco-Home Services</Link>
        </section>
      </main>
      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Sod installation · Lawn restoration · Property services</span>
        <Link href="/">Eco-Home Services home</Link>
        <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
          Google Business Profile
        </a>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
