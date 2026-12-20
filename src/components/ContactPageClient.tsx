"use client";

import styles from "../app/page.module.css";
import { ContactSection } from "./ContactSection";
import { HomeHeader } from "./HomeHeader";
import { SiteFooter } from "./SiteFooter";
import { contactSection, services } from "../lib/homeData";
import { useQuoteCart } from "../lib/quoteCart";

export function ContactPageClient() {
  const selectedServiceTitle = services[0]?.title ?? "";
  const { projects, replaceProjects } = useQuoteCart();

  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>Contact Eco-Home Services</p>
          <h1>Request a quote for your home or property.</h1>
          <p>
            Tell us what you need, where the work is and when you would like it
            done. Add projects to your quote list for a more complete request.
          </p>
        </section>
        <ContactSection
          contact={contactSection}
          services={services}
          selectedServiceTitle={selectedServiceTitle}
          quoteCart={projects}
          onQuoteCartChange={replaceProjects}
        />
      </main>
      <SiteFooter />
    </div>
  );
}
