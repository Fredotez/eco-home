import type { Metadata } from "next";
import { MovingServicePage } from "../../components/MovingServicePage";

export const metadata: Metadata = {
  title: "Ottawa Movers, Delivery & Junk Removal",
  description:
    "Book Ottawa movers for residential and office relocations, labour-only unloading, furniture delivery, junk removal and property cleanouts. View pricing or request a quote.",
};

export default function MovingPage() {
  return <MovingServicePage />;
}
