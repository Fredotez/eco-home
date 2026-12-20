import type { Metadata } from "next";
import { ContactPageClient } from "../../components/ContactPageClient";

export const metadata: Metadata = {
  title: "Contact Eco-Home Services | Request an Ottawa Quote",
  description:
    "Contact Eco-Home Services for an Ottawa moving, cleaning, home improvement or commercial property quote.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
