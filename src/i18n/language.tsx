"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const Language = createContext({ pt: false, choose: (_pt: boolean) => { void _pt; } });
const key = "faultline.language";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [pt, setPt] = useState(false);
  useEffect(() => {
    function restore() {
      try {
        const saved = localStorage.getItem(key) === "pt-BR";
        document.documentElement.lang = saved ? "pt-BR" : "en";
        setPt(saved);
      } catch { /* Storage may be unavailable in private browsing. */ }
    }
    restore();
    window.addEventListener("storage", restore);
    return () => window.removeEventListener("storage", restore);
  }, []);
  function choose(next: boolean) {
    setPt(next);
    const language = next ? "pt-BR" : "en";
    document.documentElement.lang = language;
    try { localStorage.setItem(key, language); } catch { /* Keep the in-memory preference. */ }
  }
  return <Language.Provider value={{ pt, choose }}>{children}</Language.Provider>;
}

export function useLanguage() {
  const { pt } = useContext(Language);
  return { pt, t: (english: string, portuguese: string) => pt ? portuguese : english };
}

export function LanguageSwitch() {
  const { pt, choose } = useContext(Language);
  return <div className="language" role="group" aria-label={pt ? "Idioma" : "Language"}>
    <button type="button" lang="en" aria-label="EN · English" aria-pressed={!pt}
      onClick={() => choose(false)}>EN</button>
    <button type="button" lang="pt-BR" aria-label="PT-BR · Português do Brasil" aria-pressed={pt}
      onClick={() => choose(true)}>PT-BR</button>
  </div>;
}
