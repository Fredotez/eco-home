import type { Metadata } from "next";
import { InterlockServicePage } from "../../components/InterlockServicePage";

export const metadata: Metadata = {
  title: "Interlock Installation & Paver Sealing Ottawa | Eco-Home Services",
  description:
    "Interlock installation, cleaning, re-sanding and paver sealing for Ottawa patios, driveways, walkways and entrances.",
};

export default function InterlockPage() {
  return <InterlockServicePage />;
}
