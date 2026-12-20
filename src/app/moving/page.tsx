import type { Metadata } from "next";
import { MovingServicePage } from "../../components/MovingServicePage";

export const metadata: Metadata = {
  title: "Ottawa Movers, Delivery & Junk Removal",
  description:
    "Book local and residential movers, furniture delivery, commercial logistics, junk removal and property cleanouts in Ottawa and Gatineau. View pricing or request a quote.",
};

export default function MovingPage() {
  return <MovingServicePage />;
}
