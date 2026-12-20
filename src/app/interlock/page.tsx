import type { Metadata } from "next";
import { InterlockServicePage } from "../../components/InterlockServicePage";

export const metadata: Metadata = {
  title: "Interlock Installation & Paver Sealing Ottawa",
  description:
    "Build an interlock patio, driveway or walkway in Ottawa, or refresh existing pavers with cleaning, joint re-sanding and paver sealing. Serving Ottawa and Gatineau.",
};

export default function InterlockPage() {
  return <InterlockServicePage />;
}
