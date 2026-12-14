import { challenges } from "../../content/challenges";
import Catalog from "./catalog";

export default function Challenges() {
  return <Catalog tickets={challenges.map(({ id, slug, title, company, difficulty, category, severity, estimatedMinutes }) =>
    ({ id, slug, title, company, difficulty, category, severity, estimatedMinutes }))} />;
}
