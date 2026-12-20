import type { Metadata } from "next";
import { SodServicePage } from "../../components/SodServicePage";

export const metadata: Metadata = {
  title: "Sod Installation & Lawn Replacement Ottawa",
  description:
    "Restore your Ottawa lawn with old grass removal, soil preparation, grading and premium sod installation. Compare lawn replacement packages and request an estimate.",
};

export default function SodPage() {
  return <SodServicePage />;
}
