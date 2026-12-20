import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { services } from "../../lib/homeData";

export const metadata: Metadata = {
  title: "Home Services in Ottawa | Eco-Home Services",
  description:
    "Browse Eco-Home's Ottawa services: moving, cleaning, painting, handyman help, fencing, interlock, sod, driveway sealing, seasonal maintenance and more.",
};

function serviceAnchor(title: string) {
  return `service-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

function estimateHref(title: string) {
  const serviceRoutes: Record<string, string> = {
    "Moving & Transition Support": "/moving#packages",
    "Interlock Installation & Paver Sealing": "/interlock#quote",
    "Junk Removal & Property Clearing": "/moving#junk-removal",
    "Item Delivery & Commercial Logistics": "/moving#delivery",
    "Handyman & Senior Home Assistance": "/handyman#bookings",
    "Sod Installation & Lawn Restoration": "/sod#estimator",
  };

  if (serviceRoutes[title]) return serviceRoutes[title];
  return `/project-estimate/${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>Our services</p>
          <h1>Home and property services in Ottawa</h1>
          <p>
            Explore moving, cleaning, home improvement and outdoor services.
            Each service has its own details and quote options.
          </p>
        </section>
        <section id="services" className={styles.servicesSection}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Find the right support</p>
              <h2>Services for homes, businesses and properties.</h2>
            </div>
            <p>Request a tailored estimate or visit a service page for more information.</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service) => {
              const detailsHref = service.href ?? estimateHref(service.title);
              return (
                <article key={service.title} id={serviceAnchor(service.title)} className={styles.serviceCard}>
                  <Link href={detailsHref} className={styles.serviceImage} aria-label={`View ${service.title}`}>
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, 33vw"
                      style={{ objectPosition: service.imagePosition ?? "center" }}
                    />
                  </Link>
                  <div className={styles.serviceBody}>
                    <div className={styles.serviceTitleRow}>
                      <h3><Link href={detailsHref}>{service.title}</Link></h3>
                      {service.priceEstimate ? <span>{service.priceEstimate}</span> : null}
                    </div>
                    <p>{service.description}</p>
                    <Link className={styles.quoteCartButton} href={estimateHref(service.title)}>
                      Build estimate &amp; add to quote <span aria-hidden="true">→</span>
                    </Link>
                    {service.title === "Moving & Transition Support" ? (
                      <Link className={styles.movingPricingLink} href="/moving#specialty-pricing">
                        Appliance, specialty-item &amp; truck pricing
                      </Link>
                    ) : null}
                    <Link href={detailsHref}>Learn more <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
