"use client";

import styles from "./EstimateContactFields.module.css";

export type EstimateContactInfo = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
};

type EstimateContactField = keyof EstimateContactInfo;

const contactFields: {
  key: Exclude<EstimateContactField, "address">;
  label: string;
  type: string;
  autoComplete: string;
}[] = [
  { key: "firstName", label: "First name", type: "text", autoComplete: "given-name" },
  { key: "lastName", label: "Last name", type: "text", autoComplete: "family-name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
];

export function EstimateContactFields({
  value,
  onChange,
  consent,
  onConsentChange,
  requireAddress = false,
}: {
  value: EstimateContactInfo;
  onChange: (field: EstimateContactField, value: string) => void;
  consent: boolean;
  onConsentChange: (consent: boolean) => void;
  requireAddress?: boolean;
}) {
  return (
    <fieldset className={styles.group}>
      <legend>Contact information</legend>
      <div className={styles.grid}>
        {contactFields.map((field) => (
          <label className={styles.field} key={field.key}>
            {field.label}
            <input
              type={field.type}
              autoComplete={field.autoComplete}
              required
              value={value[field.key]}
              onChange={(event) => onChange(field.key, event.target.value)}
            />
          </label>
        ))}
        {requireAddress ? (
          <label className={`${styles.field} ${styles.addressField}`}>
            Project address for the final in-person quote
            <input
              type="text"
              autoComplete="street-address"
              placeholder="Street address, city and postal code"
              required
              value={value.address}
              onChange={(event) => onChange("address", event.target.value)}
            />
          </label>
        ) : null}
      </div>
      <label className={styles.consent}>
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(event) => onConsentChange(event.target.checked)}
        />
        I agree to send my contact information and estimate details to
        Eco-Home Services so the team can prepare my quote and contact me.
      </label>
    </fieldset>
  );
}
