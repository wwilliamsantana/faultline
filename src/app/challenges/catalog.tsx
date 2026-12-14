"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "../../components/ui/button";
import type { Challenge } from "../../features/challenges/schema";
import "./catalog.css";

type Ticket = Pick<Challenge, "id" | "title" | "company" | "slug" | "severity" | "category" | "difficulty" | "estimatedMinutes">;

export default function Catalog({ tickets }: { tickets: Ticket[] }) {
  const [level, setLevel] = useState("");
  const [category, setCategory] = useState("");
  const filtered = tickets.filter(t => (!level || t.difficulty === level) && (!category || t.category === category));
  return <main className="catalog">
    <Link href="/">← Faultline</Link>
    <h1>Incident queue</h1>
    <div className="filters">
      <label>Difficulty<select value={level} onChange={e => setLevel(e.target.value)}>
        <option value="">All levels</option>
        {["easy", "medium", "hard"].map(v => <option key={v}>{v}</option>)}
      </select></label>
      <label>Category<select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="">All categories</option>
        {Array.from(new Set(tickets.map(t => t.category))).sort().map(v => <option key={v}>{v}</option>)}
      </select></label>
      <Button disabled={!level && !category} onClick={() => { setLevel(""); setCategory(""); }}>Clear filters</Button>
    </div>
    <p role="status">{filtered.length ? filtered.length + (filtered.length === 1 ? " incident" : " incidents") : "No matching incidents. Try clearing the filters."}</p>
    {filtered.map(t => <Link className="ticket" key={t.id} href={"/challenges/" + t.slug}>
      <span className="label">{t.id}</span>
      <span><strong>{t.title}</strong><br />{t.company} · {t.category}</span>
      <span>{t.severity} severity</span>
      <span>{t.difficulty} · {t.estimatedMinutes} min →</span>
    </Link>)}
  </main>;
}
