import { notFound } from "next/navigation";
import { challenges } from "../../../content/challenges";
import Workspace from "../../../features/workspace/workspace";

export default async function Incident({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = challenges.findIndex(c => c.slug === slug);
  if (index < 0) notFound();
  const item = challenges[index];
  const next = challenges[index + 1];
  return <Workspace key={item.id} item={item}
    nextIncident={next ? { id: next.id, slug: next.slug } : null} />;
}
