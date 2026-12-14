"use client";

import { LanguageSwitch, useLanguage } from "../../i18n/language";
import { incidents, severity, terms } from "../../i18n/incidents";
import Link from "next/link";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import type { Challenge } from "../../features/challenges/schema";
import "./catalog.css";

type Ticket = Pick<Challenge, "id" | "title" | "company" | "slug" | "severity" | "category" | "difficulty" | "estimatedMinutes">;

export default function Catalog({ tickets }: { tickets: Ticket[] }) {
  const { pt, t } = useLanguage();
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");
  const filtered = tickets.filter(t => (!level || t.difficulty === level) && (!category || t.category === category));
  return <main className="catalog">
    <header className="catalog-header"><Link href="/">← Faultline</Link><LanguageSwitch /></header>
    <h1>{t("Incident queue", "Catálogo de incidentes")}</h1>
    <div className="filters">
      <label>{t("Difficulty", "Dificuldade")}<select value={level} onChange={e => setLevel(e.target.value)}>
        <option value="">{t("All levels", "Todos os níveis")}</option>
        {["easy", "medium", "hard"].map(v => <option key={v} value={v}>{pt ? terms[v] ?? v : v}</option>)}
      </select></label>
      <label>{t("Category", "Categoria")}<select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">{t("All categories", "Todas as categorias")}</option>
        {Array.from(new Set(tickets.map(t => t.category))).sort().map(v => <option key={v} value={v}>{pt ? terms[v] ?? v : v}</option>)}
      </select></label>
      <Button disabled={!level && !category} onClick={() => { setLevel(""); setCategory(""); }}>{t("Clear filters", "Limpar filtros")}</Button>
    </div>
    <p role="status">{filtered.length ? filtered.length + (filtered.length === 1 ? t(" incident", " incidente") : t(" incidents", " incidentes")) : t("No matching incidents. Try clearing the filters.", "Nenhum incidente encontrado. Tente limpar os filtros.")}</p>
    {filtered.map(t => <Link className="ticket" key={t.id} href={"/challenges/" + t.slug}>
      <span className="label">{t.id}</span>
      <span><strong>{pt ? incidents[t.id].title : t.title}</strong><br />{t.company} · {pt ? terms[t.category] : t.category}</span>
      <span>{pt ? severity[t.severity] : t.severity + " severity"}</span>
      <span>{pt ? terms[t.difficulty] : t.difficulty} · {t.estimatedMinutes} min →</span>
    </Link>)}
  </main>;
}
