"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Challenge } from "../challenges/schema";
import { runDiscount } from "../execution/run";
import { localRunner } from "../execution/local";
import { Button } from "../../components/ui/button";
import { Editor } from "../editor/editor";
import "./workspace.css";

type Result = Awaited<ReturnType<typeof runDiscount>>;

export default function Workspace({ item }: { item: Challenge }) {
  const [tab, setTab] = useState("Ticket");
  const [size, setSize] = useState(40);
  const [result, setResult] = useState<Result | "running" | null>(null);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const initial = item.files.find(f => f.path === item.entrypoint)!.content;
  const [code, setCode] = useState(initial);

  async function run() {
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setResult("running");
    const next = await runDiscount(code, item.tests, 0, localRunner, controller.signal);
    if (!controller.signal.aborted) setResult(next);
  }

  return <main className="work">
    <header>
      <Link href="/">Faultline</Link>
      <span className="label">{item.id}</span>
      <input type="range" min="30" max="55" aria-label="Ticket width" value={size}
        onChange={e => setSize(Number(e.target.value))} />
    </header>
    <nav aria-label="Workspace views">{["Ticket", "Code"].map(name =>
      <Button key={name} aria-pressed={tab === name} primary={tab === name}
        onClick={() => setTab(name)}>{name}</Button>)}</nav>
    <div className="split" data-tab={tab} style={{ gridTemplateColumns: size + "% minmax(0,1fr)" }}>
      <article>
        <span className="label">{item.company}</span>
        <h1>{item.title}</h1>
        <small>{item.severity} severity · {item.difficulty} · {item.estimatedMinutes} min</small>
        <p>{item.description}</p>
        <h2>Expected</h2><p>{item.expectedBehavior}</p>
        <h2>Observed</h2><p>{item.actualBehavior}</p>
        <h2>Checkout logs</h2>
        <pre>{item.logs.join("\n")}</pre>
      </article>
      <section>
        <h2>{item.entrypoint}</h2>
        <Editor initial={initial} onChange={setCode} />
        <Button primary onClick={run} disabled={result === "running"}>Run tests</Button>
        <div role="status">
          {!result ? "Ready to test" : result === "running" ? "Running…" :
            "cases" in result ? result.cases.filter(c => c.passed).length + " / " + result.cases.length + " passed" :
            result.status + " · Check the local runner and try again."}
        </div>
      </section>
    </div>
  </main>;
}
