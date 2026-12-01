import type { Metadata } from "next";
import { SodServicePage } from "../../components/SodServicePage";

export const metadata: Metadata = {
  title: "Sod Installation & Lawn Restoration Ottawa | Eco-Home Services",
  description:
    "Replace a dead or damaged lawn with sod removal, soil preparation and premium sod installation in Ottawa. Explore packages and request an estimate.",
};

export default function SodPage() {
  return <SodServicePage />;
}
