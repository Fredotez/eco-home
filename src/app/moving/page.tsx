import type { Metadata } from "next";
import { MovingServicePage } from "../../components/MovingServicePage";

export const metadata: Metadata = {
  title: "Moving, Delivery & Junk Removal Ottawa | Eco-Home Services",
  description:
    "Book moving, item delivery and junk removal in Ottawa with one local team. Compare moving rates, view delivery pricing and request a tailored quote.",
};

export default function MovingPage() {
  return <MovingServicePage />;
}
