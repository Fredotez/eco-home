"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useQuoteCart } from "../lib/quoteCart";
import type { ServiceItem } from "../types/home";
import styles from "../app/project-estimate/project-estimate.module.css";
import { HomeHeader } from "./HomeHeader";
import {
  EstimateContactFields,
  type EstimateContactInfo,
} from "./EstimateContactFields";
import { requiresOnsiteEstimateAddress } from "../lib/estimateRules";

const paintingPackages = [
  { name: "Single room", price: 650 },
  { name: "Multi-room package", price: 2750 },
  { name: "Full interior", price: 6500 },
];

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function ProjectEstimateBuilder({ service }: { service: ServiceItem }) {
  const { addProject } = useQuoteCart();
  const [packageName, setPackageName] = useState(paintingPackages[0].name);
  const [hours, setHours] = useState("2");
  const [details, setDetails] = useState("");
  const [fenceMaterial, setFenceMaterial] = useState("PVC");
  const [fenceLength, setFenceLength] = useState("");
  const [gateCount, setGateCount] = useState("0");
  const [drivewayArea, setDrivewayArea] = useState("");
  const [drivewayCondition, setDrivewayCondition] = useState("Good condition");
  const [contact, setContact] = useState<EstimateContactInfo>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [consent, setConsent] = useState(false);
  const [added, setAdded] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState("");

  const isPainting = service.title === "Premium Painting Services";
  const isHomeImprovement = service.title === "Home Improvement Projects";
  const isSeasonal = service.title === "Seasonal Maintenance";
  const isFence = service.title === "Fence Installation";
  const isDriveway = service.title === "Driveway Sealing";
  const isHourly = isHomeImprovement || isSeasonal;
  const isFixedPackage = isPainting;
  const requiresAddress = requiresOnsiteEstimateAddress([service.title]);
  const selectedPackage = paintingPackages.find((item) => item.name === packageName) ?? paintingPackages[0];
  const estimatedHours = Number(hours);
  const rateRange = isHomeImprovement ? [120, 220] : [120, 200];
  const estimate = isFixedPackage
    ? `Starting at ${formatCurrency(selectedPackage.price)} before HST`
    : isHourly && Number.isFinite(estimatedHours) && estimatedHours > 0
      ? `${formatCurrency(rateRange[0] * estimatedHours)}–${formatCurrency(rateRange[1] * estimatedHours)} before HST`
      : undefined;

  function isEstimateValid() {
    if (isHourly && (!Number.isSafeInteger(estimatedHours) || estimatedHours < 1)) {
      setError("Enter a whole number of hours greater than zero.");
      return false;
    }
    return true;
  }

  function getProjectDetails() {
    return [
      isPainting ? `Selected package: ${selectedPackage.name}.` : "",
      isHourly ? `Planning duration: ${estimatedHours} hours.` : "",
      isFence ? `Fence material: ${fenceMaterial}.` : "",
      isFence && fenceLength ? `Approximate fence length: ${fenceLength} linear ft.` : "",
      isFence ? `Number of gates: ${gateCount}.` : "",
      isDriveway && drivewayArea ? `Approximate driveway area: ${drivewayArea} sq. ft.` : "",
      isDriveway ? `Asphalt condition: ${drivewayCondition}.` : "",
      contact.address.trim() ? `Project address: ${contact.address.trim()}.` : "",
      requiresAddress ? "Final pricing requires an in-person site review." : "",
      details.trim() ? `Project details: ${details.trim()}` : "",
      !isFixedPackage && !isHourly
        ? "Custom scope requested; final pricing requires review."
        : "",
    ].filter(Boolean).join("\n");
  }

  function addEstimate() {
    setError("");
    if (!isEstimateValid()) return;

    addProject({
      service: service.title,
      estimate,
      details: getProjectDetails() || "Project details to follow.",
    });
    setAdded(true);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitted(false);
    if (!isEstimateValid()) return;

    setIsSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: contact.firstName,
          lastName: contact.lastName,
          email: contact.email,
          phone: contact.phone,
          address: requiresAddress ? contact.address : "",
          service: service.title,
          services: [service.title],
          consent,
          message: [
            `Preliminary estimate: ${estimate ?? "Custom quote required"}.`,
            getProjectDetails(),
          ].filter(Boolean).join("\n\n"),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data?.error || "We could not send your estimate. Please try again.");
        return;
      }
      setSubmitted(true);
    } catch {
      setError("We could not send your estimate. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.hero}>
          <Image
            src={service.image}
            alt={service.alt}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
            style={{ objectPosition: service.imagePosition ?? "center" }}
          />
          <div className={styles.overlay} />
          <div className={styles.heroCopy}>
            <p>Eco-Home Services · Project estimate</p>
            <h1>Build your {service.title.toLowerCase()} estimate.</h1>
            <p>{service.description}</p>
          </div>
        </section>

        <section className={styles.builder}>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Your project</p>
            <h2>Plan the work you need.</h2>
            <p>
              Where published rates are available, this tool provides a
              preliminary estimate. You can send your estimate to our team for
              review or add it to your quote cart.
            </p>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            {isPainting ? (
              <label>
                Painting package
                <select value={packageName} onChange={(event) => { setPackageName(event.target.value); setAdded(false); }}>
                  {paintingPackages.map((item) => (
                    <option key={item.name} value={item.name}>{item.name} · from {formatCurrency(item.price)}</option>
                  ))}
                </select>
              </label>
            ) : null}
            {isFence ? (
              <>
                <label>
                  Fence material
                  <select value={fenceMaterial} onChange={(event) => { setFenceMaterial(event.target.value); setAdded(false); }}>
                    <option>PVC</option>
                    <option>Wood</option>
                    <option>Chain-link</option>
                    <option>Aluminum or other</option>
                  </select>
                </label>
                <label>
                  Approximate fence length (linear ft.)
                  <input type="number" min="1" step="1" value={fenceLength} onChange={(event) => { setFenceLength(event.target.value); setAdded(false); }} />
                </label>
                <label>
                  Number of gates
                  <input type="number" min="0" step="1" value={gateCount} onChange={(event) => { setGateCount(event.target.value); setAdded(false); }} />
                </label>
              </>
            ) : null}
            {isDriveway ? (
              <>
                <label>
                  Approximate driveway area (sq. ft.)
                  <input type="number" min="1" step="1" value={drivewayArea} onChange={(event) => { setDrivewayArea(event.target.value); setAdded(false); }} />
                </label>
                <label>
                  Asphalt condition
                  <select value={drivewayCondition} onChange={(event) => { setDrivewayCondition(event.target.value); setAdded(false); }}>
                    <option>Good condition</option>
                    <option>Some cracks or wear</option>
                    <option>Significant damage or potholes</option>
                    <option>Unsure; needs assessment</option>
                  </select>
                </label>
              </>
            ) : null}
            {isHourly ? (
              <>
                <label>
                  Estimated service hours
                  <input type="number" min="1" step="1" value={hours} onChange={(event) => { setHours(event.target.value); setAdded(false); }} />
                </label>
                <p className={styles.rateNote}>
                  Published rate: ${rateRange[0]}–${rateRange[1]} per hour.
                  The range shown is before HST and subject to final scope.
                </p>
              </>
            ) : null}
            {!isFixedPackage && !isHourly ? (
              <p className={styles.customNotice}>
                This service is priced after reviewing the project scope.
                Share what you need and we&apos;ll prepare a tailored quote.
              </p>
            ) : null}
            <label>
              Project details
              <textarea
                rows={5}
                value={details}
                onChange={(event) => { setDetails(event.target.value); setAdded(false); }}
                placeholder="Describe the work, approximate size, location, access and preferred timing."
              />
            </label>
            <div className={styles.estimate}>
              <span>{estimate ? "Preliminary estimate" : "Pricing"}</span>
              <strong>{estimate ?? "Custom quote required"}</strong>
              <small>Final price is confirmed by Eco-Home Services after scope review.</small>
            </div>
            <EstimateContactFields
              value={contact}
              onChange={(field, value) => setContact((current) => ({ ...current, [field]: value }))}
              consent={consent}
              onConsentChange={setConsent}
              requireAddress={requiresAddress}
            />
            <button type="button" className={styles.addButton} onClick={addEstimate}>
              Add this project to my quote
            </button>
            <button type="submit" className={styles.addButton} disabled={isSending} aria-busy={isSending}>
              {isSending ? "Sending estimate..." : "Send estimate to Eco-Home Services"}
            </button>
            {error ? <p className={styles.error} role="alert">{error}</p> : null}
            {added ? <p className={styles.success} role="status">Added to your quote cart. You can continue adding projects.</p> : null}
            {submitted ? <p className={styles.success} role="status">Thanks! Your estimate details were sent to Eco-Home Services.</p> : null}
            <Link className={styles.backLink} href="/services">Back to all services</Link>
          </form>
        </section>
      </main>
    </div>
  );
}
