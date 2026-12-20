import type { Metadata } from "next";
import styles from "../page.module.css";
import { HomeHeader } from "../../components/HomeHeader";
import { RealtorPartnerSection } from "../../components/RealtorPartnerSection";
import { SiteFooter } from "../../components/SiteFooter";

export const metadata: Metadata = {
  title: "Realtor Service Partnerships | Eco-Home Ottawa",
  description:
    "Coordinate listing preparation, moving, cleaning and home services through Eco-Home's Ottawa realtor partnership program.",
};

export default function RealtorPartnersPage() {
  return (
    <div className={styles.page}>
      <HomeHeader />
      <main>
        <section className={styles.subpageIntro}>
          <p className={styles.sectionEyebrow}>Real estate professional partnerships</p>
          <h1>Services that help your clients prepare, move and settle in.</h1>
          <p>
            Explore Eco-Home&apos;s partner program for coordinated residential
            services before listing, around closing and after possession.
          </p>
        </section>
        <RealtorPartnerSection />
      </main>
      <SiteFooter />
    </div>
  );
}
