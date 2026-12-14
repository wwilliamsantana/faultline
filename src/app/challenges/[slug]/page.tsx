import { notFound } from "next/navigation";
import { challenges } from "../../../content/challenges";
import Workspace from "../../../features/workspace/workspace";

export default async function Incident({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = challenges.find(c => c.slug === slug);
  if (!item) notFound();
  return <Workspace key={item.id} item={item} />;
}
