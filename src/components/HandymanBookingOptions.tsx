"use client";

import { useQuoteCart } from "../lib/quoteCart";
import styles from "../app/handyman/handyman.module.css";

type BookingOption = {
  name: string;
  duration: string;
  price: string;
};

export function HandymanBookingOptions({
  options,
  featuredClass,
}: {
  options: BookingOption[];
  featuredClass: string;
}) {
  const { addProject } = useQuoteCart();

  return (
    <div className={styles.bookingGrid}>
      {options.map((option, index) => (
        <article key={option.name} className={index === 1 ? featuredClass : ""}>
          <h3>{option.name}</h3>
          <p>{option.duration}</p>
          <strong>{option.price}</strong>
          <span>plus materials and HST</span>
          <button
            type="button"
            onClick={() => addProject({
              service: "Handyman & Senior Home Assistance",
              estimate: `${option.price} before materials and HST`,
              details: `${option.name}, ${option.duration} at $95/hour. Multiple eligible tasks can be included during the visit.`,
            })}
          >
            Add visit to quote cart
          </button>
        </article>
      ))}
    </div>
  );
}
