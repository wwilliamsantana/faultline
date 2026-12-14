"use client";

import { LanguageSwitch, useLanguage } from "../../i18n/language";
import { incidents, severity, terms } from "../../i18n/incidents";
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
  const { pt, t } = useLanguage();
  const copy = pt ? incidents[item.id] : item;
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
      <input type="range" min="30" max="55" aria-label={t("Ticket width", "Largura do chamado")} value={size}
        onChange={e => setSize(Number(e.target.value))} />
      <LanguageSwitch />
    </header>
    <nav aria-label={t("Workspace views", "Painéis de trabalho")}>{["Ticket", "Code"].map(name =>
      <Button key={name} aria-pressed={tab === name} primary={tab === name}
        onClick={() => setTab(name)}>{name === "Ticket" ? t("Ticket", "Chamado") : t("Code", "Código")}</Button>)}</nav>
    <div className="split" data-tab={tab} style={{ gridTemplateColumns: size + "% minmax(0,1fr)" }}>
      <article>
        <span className="label">{item.company}</span>
        <h1>{copy.title}</h1>
        <small>{pt ? severity[item.severity] : item.severity + " severity"} · {pt ? terms[item.difficulty] : item.difficulty} · {item.estimatedMinutes} min</small>
        <p>{copy.description}</p>
        <h2>{t("Expected", "Comportamento esperado")}</h2><p>{copy.expectedBehavior}</p>
        <h2>{t("Observed", "Comportamento observado")}</h2><p>{copy.actualBehavior}</p>
        <h2>{t("Incident logs", "Logs do incidente")}</h2>
        <pre>{item.logs.join("\n")}</pre>
        <h2>{t("Hints", "Dicas")} · {hints} / {copy.hints.length}</h2>
        <ol aria-live="polite">
          {copy.hints.slice(0, hints).map((hint, index) => <li key={index}>{hint}</li>)}
        </ol>
        <Button disabled={hints >= copy.hints.length} onClick={() => setHints(n => n + 1)}>
          {hints >= copy.hints.length ? t("All hints shown", "Todas as dicas exibidas") : t("Show next hint", "Mostrar próxima dica")}
        </Button>
      </article>
      <section>
        <h2>{item.entrypoint}{code !== initial && t(" · Modified", " · Alterado")}</h2>
        <Editor key={generation} initial={initial} onChange={edit} />
        <div className="actions">
          <Button onClick={() => run(false)} disabled={result === "running"}>{t("Run tests", "Executar testes")}</Button>
          <Button primary onClick={() => run(true)} disabled={result === "running"}>{t("Submit solution", "Enviar solução")}</Button>
          <Button onClick={() => {
            if (code !== initial && !window.confirm(t("Discard your edits and restore the original code?", "Descartar suas alterações e restaurar o código original?"))) return;
            edit(initial);
            setGeneration(n => n + 1);
          }}>{t("Reset code", "Restaurar código")}</Button>
        </div>
        <div role="status">
          {!result ? t("Ready to test", "Pronto para testar") : result === "running" ? t("Running…", "Executando…") :
            "cases" in result ? result.cases.filter(c => c.passed).length + " / " + result.cases.length + t(" passed", " passaram") :
            result.status === "timeout" ? t("Time limit reached. Check for loops or an unavailable runner.", "Tempo esgotado. Verifique se há loops ou se o executor está indisponível.") :
            t("Execution error. Check the local runner and try again.", "Erro de execução. Verifique o executor local e tente novamente.")}
        </div>
        {result && result !== "running" && "cases" in result && <>
          {submitted && result.status === "passed" && <aside className="panel">
            <h2>{t("Root cause", "Causa raiz")}</h2><p>{copy.explanation}</p>
          </aside>}
          {result.cases.map((c, i) => <details key={c.id} open={!c.passed}>
            <summary><strong data-pass={c.passed}>{c.passed ? t("Pass", "Passou") : t("Fail", "Falhou")}</strong>
              {" · "}{pt ? incidents[item.id].cases[i] : item.tests[i].title}</summary>
            <p>{t("Input", "Entrada")} {JSON.stringify(item.tests[i].args)} · {t("Expected", "Esperado")} {c.expected} · {t("Received", "Obtido")} {c.actual ?? t("no valid number", "nenhum número válido")}</p>
          </details>)}
        </>}
      </section>
    </div>
  </main>;
}
