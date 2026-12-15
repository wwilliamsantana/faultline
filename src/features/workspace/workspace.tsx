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

const minWidth = 25;
const maxWidth = 70;
const initialWidth = 40;

function Divider({ size, resize }: { size: number; resize: (width: number) => void }) {
  const { t } = useLanguage();
  const drag = useRef<{ x: number; width: number; start: number } | null>(null);
  const update = (value: number) => resize(Math.max(minWidth, Math.min(maxWidth, Math.round(value))));
  return <div className="divider" role="separator" tabIndex={0}
    aria-orientation="vertical" aria-controls="ticket"
    aria-label={t("Ticket width", "Largura do chamado")}
    aria-valuemin={minWidth} aria-valuemax={maxWidth} aria-valuenow={size}
    aria-valuetext={size + "%"}
    title={t("Drag to resize · Double-click to reset", "Arraste para ajustar · Clique duas vezes para restaurar")}
    onPointerDown={event => {
      if (!event.isPrimary || event.button !== 0 || drag.current) return;
      const handle = event.currentTarget;
      handle.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, width: handle.parentElement!.clientWidth, start: size };
    }}
    onPointerMove={event => {
      const origin = drag.current;
      if (!origin || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
      update(origin.start + (event.clientX - origin.x) * 100 / origin.width);
    }}
    onLostPointerCapture={() => { drag.current = null; }}
    onDoubleClick={() => resize(initialWidth)}
    onKeyDown={event => {
      const step = event.shiftKey ? 5 : 1;
      switch (event.key) {
        case "ArrowLeft": update(size - step); break;
        case "ArrowRight": update(size + step); break;
        case "Home": update(minWidth); break;
        case "End": update(maxWidth); break;
        default: return;
      }
      event.preventDefault();
    }}
  />;
}

export default function Workspace({ item, nextIncident }: {
  item: Challenge;
  nextIncident: Pick<Challenge, "id" | "slug"> | null;
}) {
  const { pt, t } = useLanguage();
  const copy = pt ? incidents[item.id] : item;
  const [tab, setTab] = useState("Ticket");
  const [size, setSize] = useState(initialWidth);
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
  const passed = result !== "running" && result?.status === "passed";
  async function run(submit: boolean) {
    if (submit && !passed) return;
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
      <LanguageSwitch />
    </header>
    <nav aria-label={t("Workspace views", "Painéis de trabalho")}>{["Ticket", "Code"].map(name =>
      <Button key={name} aria-pressed={tab === name} primary={tab === name}
        onClick={() => setTab(name)}>{name === "Ticket" ? t("Ticket", "Chamado") : t("Code", "Código")}</Button>)}</nav>
    <div className="split" data-tab={tab} style={{ gridTemplateColumns: size + "% 0 minmax(0,1fr)" }}>
      <article id="ticket">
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
      <Divider size={size} resize={setSize} />
      <section>
        <h2>{item.entrypoint}{code !== initial && t(" · Modified", " · Alterado")}</h2>
        <Editor key={generation} initial={initial} onChange={edit} />
        <div className="actions">
          <Button primary={!passed} onClick={() => run(false)} disabled={result === "running"}>{t("Run tests", "Executar testes")}</Button>
          {(!submitted || !passed) && <Button primary={passed} onClick={() => run(true)} disabled={!passed}>
            {submitted && result === "running" ? t("Submitting…", "Enviando…") : t("Submit solution", "Enviar solução")}
          </Button>}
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
          {submitted && result.status === "passed" && <aside className="panel resolution">
            <p role="status">{t("Solution accepted", "Solução aprovada")} · {item.id}</p>
            <h2>{t("Root cause", "Causa raiz")}</h2><p>{copy.explanation}</p>
            {nextIncident ? <Link className="action primary" href={"/challenges/" + nextIncident.slug}>
              {t("Next bug", "Próximo bug")} · {nextIncident.id} →
            </Link> : <>
              <p>{t("This is the last incident in the queue.", "Este é o último incidente do catálogo.")}</p>
              <Link className="action primary" href="/challenges">{t("Back to catalog", "Voltar ao catálogo")} →</Link>
            </>}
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
