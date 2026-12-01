"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import styles from "./page.module.css";
import { ContactSection } from "../components/ContactSection";
import { HomeHeader } from "../components/HomeHeader";
import { RealtorPartnerSection } from "../components/RealtorPartnerSection";
import { contactSection, hero, services, whyChoose } from "../lib/homeData";
import { googleBusinessProfileUrl } from "../lib/siteLinks";
import { useQuoteCart } from "../lib/quoteCart";

const popularServices = [
  { number: "01", title: "Moving", description: "Local, residential and commercial moves.", href: "/moving" },
  { number: "02", title: "Fencing", description: "PVC, chain-link, wood and more.", href: "/fence-installation" },
  { number: "03", title: "Interlock", description: "Patios, walkways and outdoor entrances.", href: "/interlock" },
  { number: "04", title: "Sod", description: "Preparation and premium lawn installation.", href: "/sod" },
  { number: "05", title: "Driveways", description: "Asphalt sealing and surface protection.", href: "/driveway-sealing" },
  { number: "06", title: "Painting", description: "Prepared, protected and professionally finished.", href: "#service-premium-painting-services" },
];

const guides = [
  {
    category: "Moving",
    title: "10 Ways to Prepare for a Smoother Moving Day",
    summary: "Organize boxes, access, furniture and essentials before the crew arrives.",
    href: "/blog#moving-day-checklist",
  },
  {
    category: "Painting",
    title: "How to Prepare Your Home for Interior Painting",
    summary: "Protect belongings and help your painting project start efficiently.",
    href: "/blog#prepare-home-for-painting",
  },
  {
    category: "Sod",
    title: "How to Care for Newly Installed Sod",
    summary: "Watering, foot traffic and first-mowing guidance for a better start.",
    href: "/blog#new-sod-care",
  },
  {
    category: "Fencing",
    title: "Choosing the Right PVC Fence for Your Yard",
    summary: "Compare privacy, semi-private, picket and gate options.",
    href: "/blog#choosing-pvc-fence",
  },
  {
    category: "Interlock",
    title: "What to Consider Before an Interlock Project",
    summary: "Think through drainage, access, materials and how the area will be used.",
    href: "/blog#prepare-for-interlock",
  },
];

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

export default function Home() {
  const [selectedServiceTitle, setSelectedServiceTitle] = useState(services[0]?.title ?? "");
  const { projects, replaceProjects } = useQuoteCart();

  return (
    <div id="top" className={styles.page}>
      <HomeHeader />

      <main>
        <section className={styles.heroSection}>
          <Image
            src="/img/Home.jpg"
            alt="Beautiful modern Ottawa home"
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
          <div className={styles.heroOverlay} />
          <div className={styles.heroContent}>
            <p className={styles.heroEyebrow}>Ottawa&apos;s all-in-one home service team</p>
            <h1>{hero.headline}</h1>
            <p className={styles.heroText}>{hero.description}</p>
            <div className={styles.heroActions}>
              <a href="#contact" className={styles.primaryButton}>Get a Free Quote</a>
              <a href="#services" className={styles.secondaryButton}>View Services &amp; Pricing</a>
            </div>
          </div>
        </section>

        <section className={styles.statsBand} aria-label="Company highlights">
          <div><strong>2019</strong><span>Serving local property owners since</span></div>
          <div><strong>12</strong><span>Residential and commercial services</span></div>
          <div><strong>Ottawa</strong><span>Local, responsive coordination</span></div>
          <div><strong>One team</strong><span>Multiple home solutions</span></div>
        </section>

        <section className={styles.popularServices} aria-label="Popular services">
          {popularServices.map((service) => {
            const content = (
              <>
                <span>{service.number}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <b>View service <span aria-hidden="true">→</span></b>
              </>
            );

            return service.href.startsWith("/") ? (
              <Link className={styles.popularService} href={service.href} key={service.number}>
                {content}
              </Link>
            ) : (
              <a className={styles.popularService} href={service.href} key={service.number}>
                {content}
              </a>
            );
          })}
        </section>

        <section className={styles.introSection}>
          <div>
            <p className={styles.sectionEyebrow}>Your home. Our priority.</p>
            <h2>Trusted support for every home project, move and season.</h2>
            <p className={styles.sectionText}>
              Eco-Home brings together practical moving support, property improvements,
              installations and seasonal maintenance under one reliable local team.
            </p>
            <a href="#services" className={styles.textLink}>Explore what we can do <span>→</span></a>
          </div>
          <div className={styles.featureGrid}>
            {whyChoose.concat([
              { title: "Flexible support", description: "From one-time jobs to seasonal property needs." },
            ]).map((item, index) => (
              <article key={item.title} className={styles.feature}>
                <span className={styles.featureIcon}>{["✓", "⌂", "✦", "↗"][index]}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={styles.servicesSection}>
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Our services</p>
              <h2>Complete home services for every need.</h2>
            </div>
            <p>Choose a service below to learn more, see pricing where available, or request a tailored estimate.</p>
          </div>
          <div className={styles.servicesGrid}>
            {services.map((service) => (
              <article key={service.title} id={serviceAnchor(service.title)} className={styles.serviceCard}>
                {service.href ? (
                  <Link
                    href={service.href}
                    className={styles.serviceImage}
                    aria-label={`View ${service.title}`}
                  >
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectPosition: service.imagePosition ?? "center" }} />
                  </Link>
                ) : (
                  <div className={styles.serviceImage}>
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 700px) 100vw, 33vw" style={{ objectPosition: service.imagePosition ?? "center" }} />
                  </div>
                )}
                <div className={styles.serviceBody}>
                  <div className={styles.serviceTitleRow}>
                    <h3>
                      {service.href ? (
                        <Link href={service.href}>{service.title}</Link>
                      ) : (
                        service.title
                      )}
                    </h3>
                    {service.priceEstimate && <span>{service.priceEstimate}</span>}
                  </div>
                  <p>{service.description}</p>
                  <Link
                    className={styles.quoteCartButton}
                    href={estimateHref(service.title)}
                  >
                    Build estimate &amp; add to quote <span aria-hidden="true">→</span>
                  </Link>
                  {service.href ? (
                    <>
                      {service.title === "Moving & Transition Support" ? (
                        <Link
                          className={styles.movingPricingLink}
                          href="/moving#specialty-pricing"
                        >
                          Appliance, specialty-item &amp; truck pricing
                        </Link>
                      ) : null}
                      <Link href={service.href}>
                        Learn more <span>→</span>
                      </Link>
                    </>
                  ) : (
                    <a
                      href="#contact"
                      onClick={() => setSelectedServiceTitle(service.title)}
                    >
                      Learn more <span>→</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.commercialSection} id="commercial">
          <div className={styles.commercialIntro}>
            <p className={styles.heroEyebrow}>Commercial and property services</p>
            <h2>One local contact for business moves, turnovers and property projects.</h2>
            <p>
              We help offices, retail locations, property managers, real estate
              professionals, landlords and contractors coordinate moving,
              delivery, cleaning, clearing and exterior improvements.
            </p>
            <div className={styles.audienceTags}>
              <span>Property managers</span><span>Real estate teams</span>
              <span>Offices and retailers</span><span>Landlords</span><span>Contractors</span>
            </div>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#contact">Request Commercial Information</a>
              <a className={styles.secondaryButton} href="#realtor-partners">Realtor Partnerships</a>
            </div>
          </div>
          <div className={styles.commercialGrid}>
            {[
              ["Office and Business Moving", "Office relocations, internal moves, furniture handling, packing support and coordinated placement."],
              ["Turnovers and Make-Ready Work", "Cleaning, junk removal, painting, minor repairs and property preparation between occupants."],
              ["Commercial Delivery", "Business items, project materials, scheduled stops, receiving support and room-of-choice placement."],
              ["Exterior Improvements", "Fencing, interlock, sod, landscaping and driveway services for eligible commercial properties."],
              ["Site Clearing", "Office furniture, unwanted contents, eligible renovation material and property cleanouts."],
              ["Coordinated Projects", "One request can combine several services around access, deadlines and property handover requirements."],
            ].map(([title, description], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p className={styles.commercialFooter}>
            <strong>Need a service plan?</strong> Tell us the property type,
            required services, address, deadline and access conditions. We will
            confirm availability and prepare a scope-based quote.
          </p>
        </section>

        <RealtorPartnerSection />

        <section className={styles.whyUs}>
          <div>
            <p className={styles.heroEyebrow}>Why Eco-Home</p>
            <h2>Your property is part of the job.</h2>
          </div>
          <div className={styles.whyList}>
            <p><strong>Clear scope</strong><span>We explain what is included and what can affect the final quote.</span></p>
            <p><strong>Professional care</strong><span>Protection, preparation and cleanup are built into our approach.</span></p>
            <p><strong>Coordinated services</strong><span>Combine related work through one local team and one point of contact.</span></p>
          </div>
        </section>

        <section className={styles.serviceArea}>
          <div>
            <p className={styles.sectionEyebrow}>Service area</p>
            <h2>Local help across Ottawa and Gatineau.</h2>
            <p className={styles.sectionText}>
              Project availability depends on the service, crew schedule and
              travel requirements. Contact us to confirm your address and
              preferred timing.
            </p>
            <div className={styles.areaTags}>
              {["Ottawa", "Gatineau", "Kanata", "Orléans", "Barrhaven", "Nepean", "Gloucester", "Stittsville", "Rockcliffe Park", "Rothwell Heights"].map((area) => <span key={area}>{area}</span>)}
            </div>
          </div>
          <aside>
            <h3>Planning a larger project?</h3>
            <p>
              We also review requests in surrounding communities and coordinate
              selected long-distance moving, commercial and multi-service projects.
            </p>
            <a className={styles.primaryButton} href="#contact">Check Our Service Area</a>
          </aside>
        </section>

        <section className={styles.tipsSection} id="tips">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.sectionEyebrow}>Tips from Eco-Home Services</p>
              <h2>Plan your next move or home project with confidence.</h2>
            </div>
            <p>Practical guidance for Ottawa homeowners, movers, landlords and property managers.</p>
          </div>
          <div className={styles.tipsGrid}>
            {guides.map((guide) => (
              <article className={styles.tipCard} key={guide.title}>
                <span>{guide.category}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <Link href={guide.href}>Read the guide <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <Link className={styles.textLink} href="/blog">View all tips &amp; guides <span>→</span></Link>
        </section>

        <ContactSection
          contact={contactSection}
          services={services}
          selectedServiceTitle={selectedServiceTitle}
          quoteCart={projects}
          onQuoteCartChange={replaceProjects}
        />
      </main>

      <footer className={styles.footer}>
        <strong>ECO-HOME <span>SERVICES</span></strong>
        <span>Moving · Fencing · Interlock · Painting · Sod · Property Services</span>
        <span>Ottawa, Gatineau and surrounding communities</span>
        <nav aria-label="Footer navigation">
          <Link href="/#services">Services</Link>
          <Link href="/#realtor-partners">Realtor Partners</Link>
          <Link href="/blog">Tips &amp; Guides</Link>
          <Link href="/#contact">Contact</Link>
          <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
            Google Business Profile
          </a>
        </nav>
        <small>© {new Date().getFullYear()} Eco-Home Services.</small>
      </footer>
    </div>
  );
}
