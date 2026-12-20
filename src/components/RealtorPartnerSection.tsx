"use client";

import { useState, type FormEvent } from "react";
import styles from "../app/page.module.css";

const partnershipBenefits = [
  {
    title: "Before listing",
    description:
      "Cleaning, junk removal, painting, minor repairs, landscaping, sod and exterior improvements.",
  },
  {
    title: "Moving and closing",
    description:
      "Residential moving, delivery, packing support, move-out cleaning and property clearing.",
  },
  {
    title: "After possession",
    description:
      "Move-in cleaning, furniture setup, fencing, interlock and coordinated home improvements.",
  },
  {
    title: "Partner support and savings",
    description:
      "A direct contact, scope-based quotes and a 10% preferred-client discount on eligible residential services.",
  },
];

export function RealtorPartnerSection() {
  const [form, setForm] = useState({
    fullName: "",
    brokerage: "",
    email: "",
    phone: "",
    areas: "",
    services: "",
    estimatedReferrals: "",
    details: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSending(true);
    const message = [
      `Brokerage: ${form.brokerage}`,
      `Primary service areas: ${form.areas}`,
      `Services clients request: ${form.services}`,
      `Estimated client referrals: ${form.estimatedReferrals}`,
      `Partnership goals: ${form.details || "Not provided"}`,
    ].join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.fullName,
          lastName: form.brokerage,
          email: form.email,
          phone: form.phone,
          service: "Realtor Partnership Request",
          message,
          consent,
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
    <section id="realtor-partners" className={styles.realtorSection}>
      <div className={styles.realtorCopy}>
        <p className={styles.sectionEyebrow}>Real estate professional partnerships</p>
        <h2>Help clients prepare, move and settle in with one service connection.</h2>
        <p className={styles.realtorIntro}>
          Our partner program helps real estate agents coordinate services
          before listing, before closing and after possession. Referred
          residential clients can receive 10% off eligible services. Larger
          commercial projects may qualify for preferred project pricing after
          the complete scope is reviewed.
        </p>
        <div className={styles.realtorBenefits}>
          {partnershipBenefits.map((benefit) => (
            <article key={benefit.title}>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>

      <form className={styles.partnerForm} onSubmit={handleSubmit}>
        <p className={styles.sectionEyebrow}>Partnership request</p>
        <h3>Tell us about your real estate business.</h3>
        <label>
          Agent or team name
          <input
            required
            value={form.fullName}
            onChange={(event) =>
              setForm({ ...form, fullName: event.target.value })
            }
          />
        </label>
        <label>
          Brokerage
          <input
            required
            value={form.brokerage}
            onChange={(event) =>
              setForm({ ...form, brokerage: event.target.value })
            }
          />
        </label>
        <div className={styles.formGrid}>
          <label>
            Email
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label>
            Phone
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(event) => setForm({ ...form, phone: event.target.value })}
            />
          </label>
        </div>
        <label>
          Primary service areas
          <input
            required
            placeholder="Example: Ottawa, Kanata and Barrhaven"
            value={form.areas}
            onChange={(event) => setForm({ ...form, areas: event.target.value })}
          />
        </label>
        <label>
          Services your clients request
          <select
            required
            value={form.services}
            onChange={(event) => setForm({ ...form, services: event.target.value })}
          >
            <option value="">Choose the main need</option>
            <option>Moving and delivery</option>
            <option>Cleaning and junk removal</option>
            <option>Painting and repairs</option>
            <option>Landscaping, sod and exterior work</option>
            <option>Several services</option>
          </select>
        </label>
        <label>
          Estimated client referrals
          <select
            required
            value={form.estimatedReferrals}
            onChange={(event) =>
              setForm({ ...form, estimatedReferrals: event.target.value })
            }
          >
            <option value="">Choose an estimate</option>
            <option>Occasional referrals</option>
            <option>1 to 2 clients per month</option>
            <option>3 to 5 clients per month</option>
            <option>6 or more clients per month</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label>
          Partnership goals
          <textarea
            rows={4}
            placeholder="Tell us how you would like to support clients or coordinate referrals"
            value={form.details}
            onChange={(event) => setForm({ ...form, details: event.target.value })}
          />
        </label>
        <label className={styles.consentField}>
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
          />
          I agree that Eco-Home Services may contact me about this partnership request.
        </label>
        <button
          type="submit"
          disabled={isSending}
          aria-busy={isSending}
          className={styles.submitButton}
        >
          {isSending ? "Sending..." : "Request Partnership Information"}
        </button>
        <p className={styles.formNote} aria-live="polite">
          {error
            ? error
            : submitted
              ? "Thanks! Your partnership request has been received."
              : "We will follow up to discuss program fit, eligible services and next steps."}
        </p>
      </form>
    </section>
  );
}
