import { challenges } from "../content/challenges";

export default function Home() {
  const incident = challenges[0];
  return (
    <main className="preview">
      <h1>Faultline</h1>
      <p>Every bug has a root cause.</p>
      <section className="panel">
        <span className="label">{incident.id} / {incident.company}</span>
        <h2>{incident.title}</h2>
        <details>
          <summary className="action">Incident brief</summary>
          <p>{incident.description}</p>
        </details>
        <a className="action primary" href={`/challenges/${incident.slug}`}>Open incident →</a>
      </section>
    </main>
  );
}
