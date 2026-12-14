"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Challenge } from "../challenges/schema";
import { runChallenge } from "../execution/run";
import { localRunner } from "../execution/local";
import { Button } from "../../components/ui/button";
import { Editor } from "../editor/editor";
import "./workspace.css";

type Result = Awaited<ReturnType<typeof runChallenge>>;

export default function Workspace({ item }: { item: Challenge }) {
  const [tab, setTab] = useState("Ticket");
  const [size, setSize] = useState(40);
  const [hints, setHints] = useState(0);
  const [generation, setGeneration] = useState(0);
  const [result, setResult] = useState<Result | "running" | null>(null);
  const active = useRef<AbortController | null>(null);
  useEffect(() => () => active.current?.abort(), []);
  const initial = item.files.find(f => f.path === item.entrypoint)!.content;
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const revision = useRef(0);
  const code = drafts[item.entrypoint] ?? initial;
  const edit = useCallback((value: string) => {
    active.current?.abort();
    revision.current++;
    setResult(null);
    setDrafts(previous => ({ ...previous, [item.entrypoint]: value }));
  }, [item.entrypoint]);

  const [submitted, setSubmitted] = useState(false);
  async function run(submit: boolean) {
    setSubmitted(submit);
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setResult("running");
    const next = await runChallenge(code, item.tests, revision.current, localRunner, controller.signal, item.target);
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
        <h2>Incident logs</h2>
        <pre>{item.logs.join("\n")}</pre>
        <h2>Hints · {hints} / {item.hints.length}</h2>
        <ol aria-live="polite">
          {item.hints.slice(0, hints).map((hint, index) => <li key={index}>{hint}</li>)}
        </ol>
        <Button disabled={hints >= item.hints.length} onClick={() => setHints(n => n + 1)}>
          {hints >= item.hints.length ? "All hints shown" : "Show next hint"}
        </Button>
      </article>
      <section>
        <h2>{item.entrypoint}{code !== initial && " · Modified"}</h2>
        <Editor key={generation} initial={initial} onChange={edit} />
        <div className="actions">
          <Button onClick={() => run(false)} disabled={result === "running"}>Run tests</Button>
          <Button primary onClick={() => run(true)} disabled={result === "running"}>Submit solution</Button>
          <Button onClick={() => {
            if (code !== initial && !window.confirm("Discard your edits and restore the original code?")) return;
            edit(initial);
            setGeneration(n => n + 1);
          }}>Reset code</Button>
        </div>
        <div role="status">
          {!result ? "Ready to test" : result === "running" ? "Running…" :
            "cases" in result ? result.cases.filter(c => c.passed).length + " / " + result.cases.length + " passed" :
            result.status === "timeout" ? "Time limit reached. Check for loops or an unavailable runner." :
            "Execution error. Check the local runner and try again."}
        </div>
        {result && result !== "running" && "cases" in result && <>
          {submitted && result.status === "passed" && <aside className="panel">
            <h2>Root cause</h2><p>{item.explanation}</p>
          </aside>}
          {result.cases.map((c, i) => <details key={c.id} open={!c.passed}>
            <summary><strong data-pass={c.passed}>{c.passed ? "Pass" : "Fail"}</strong>
              {" · "}{item.tests[i].title}</summary>
            <p>Input {JSON.stringify(item.tests[i].args)} · Expected {c.expected} · Received {c.actual ?? "no valid number"}</p>
          </details>)}
        </>}
      </section>
    </div>
  </main>;
}
