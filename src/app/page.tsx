import Link from "next/link";
import { challenges } from "../content/challenges";
import "./home.css";

export default function Home() {
  const incident = challenges[0];
  return (
    <main className="home">
      <header>
        <strong><span aria-hidden="true">ϟ</span> Faultline</strong>
        <Link href="/challenges">Incident queue ↗</Link>
      </header>
      <div className="hero">
        <section>
          <p className="label">JAVASCRIPT  /  DEBUGGING LAB</p>
          <h1>Stop solving puzzles.<br /><em>Start fixing real bugs.</em></h1>
          <p>Read the ticket, trace the logs and patch the code. Prove your fix with regression tests, right in your browser.</p>
          <Link className="action primary" href={"/challenges/" + incident.slug}>Open incident →</Link>
          <small>No account required</small>
        </section>
        <aside className="panel">
          <div><span className="label">{incident.id}</span><span>High severity</span></div>
          <h2>{incident.title}</h2>
          <p>{incident.company} · Checkout service</p>
          <dl>
            <dt>Order #815</dt><dd>$150.00</dd>
            <dt>Promotion</dt><dd>10% off</dd>
            <dt>Expected total</dt><dd>$135.00</dd>
            <dt>Charged</dt><dd>$149.90</dd>
          </dl>
          <p>Why did the customer save only ten cents?</p>
        </aside>
      </div>
      <footer>Every bug has a root cause.</footer>
    </main>
  );
}