import { notFound } from "next/navigation";
import { ProjectEstimateBuilder } from "../../../components/ProjectEstimateBuilder";
import { services } from "../../../lib/homeData";

function serviceSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function ProjectEstimatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((item) => serviceSlug(item.title) === slug);

  if (!service) notFound();

  return <ProjectEstimateBuilder service={service} />;
}
