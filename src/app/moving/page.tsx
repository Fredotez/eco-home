import type { Metadata } from "next";
import { MovingServicePage } from "../../components/MovingServicePage";

export const metadata: Metadata = {
  title: "Professional Moving Services Ottawa | Eco-Home Services",
  description:
    "Professional moving services in Ottawa. Choose a Maple Movers crew, compare hourly rates, and request a moving estimate.",
};

export default function MovingPage() {
  return <MovingServicePage />;
}
