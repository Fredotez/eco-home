import type { Metadata } from "next";
import { MovingServicePage } from "../../components/MovingServicePage";

export const metadata: Metadata = {
  title: "Professional Moving Services Ottawa | Eco-Home Services",
  description:
    "Professional moving services in Ottawa. Compare Maple Movers crew rates, calculate a truck and hourly estimate, and request an item-handling quote.",
};

export default function MovingPage() {
  return <MovingServicePage />;
}
