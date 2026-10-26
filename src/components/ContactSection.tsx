import { ContactForm } from "./ContactForm";
import type { ContactSection as ContactSectionType } from "../types/home";
import styles from "../app/page.module.css";
import type { ServiceItem } from "../types/home";

export function ContactSection({
  contact,
  services,
  selectedServiceTitle,
  onSelectedServiceChange,
}: {
  contact: ContactSectionType;
  services: ServiceItem[];
  selectedServiceTitle: string;
  onSelectedServiceChange: (title: string) => void;
}) {
  const selectedService = services.find((service) => service.title === selectedServiceTitle) ?? services[0];

  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.contactCopy}>
        <p className={styles.contactEyebrow}>Free project estimate</p>
        <h2 className={styles.contactHeading}>{contact.heading}</h2>
        <p className={styles.contactDescription}>{contact.description}</p>
        <div className={styles.contactLinks}>
          <a href="tel:+13433140177">{contact.phone}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </div>
      </div>
      <ContactForm
        services={services}
        selectedService={selectedService}
        onSelectedServiceChange={onSelectedServiceChange}
      />
    </section>
  );
}
