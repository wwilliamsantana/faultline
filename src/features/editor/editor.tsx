"use client";

import { useLanguage } from "../../i18n/language";
import { useEffect, useRef, useState } from "react";
import type { editor } from "monaco-editor/editor/editor.api";

export function Editor({ initial, onChange }: { initial: string; onChange: (code: string) => void }) {
  const { t } = useLanguage();
  const label = t("JavaScript editor", "Editor de JavaScript");
  const editorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState("loading");
  useEffect(() => {
    let disposed = false;
    let instance: editor.IStandaloneCodeEditor | undefined;
    async function mount() {
      const monaco = await import("monaco-editor/editor/editor.api");
      await import("monaco-editor/languages/definitions/javascript/register");
      if (disposed || !host.current) return;
      monaco.editor.defineTheme("faultline", {
        base: "vs-dark", inherit: true, rules: [],
        colors: { "editor.background": "#0D1117" },
      });
      instance = monaco.editor.create(host.current, {
        value: initial, language: "javascript", theme: "faultline",
        automaticLayout: true, accessibilitySupport: "auto", ariaLabel: "JavaScript editor",
        minimap: { enabled: false }, scrollBeyondLastLine: false,
        fontSize: 16, lineNumbersMinChars: 3, tabSize: 2, wordWrap: "on",
        tabFocusMode: true, padding: { top: 16 },
      });
      editorRef.current = instance;
      instance.onDidChangeModelContent(() => onChange(instance!.getValue()));
      setState("ready");
    }
    mount().catch(() => { if (!disposed) setState("error"); });
    return () => {
      disposed = true;
      const model = instance?.getModel();
      editorRef.current = null;
      instance?.dispose();
      model?.dispose();
    };
  }, [initial, onChange]);
  useEffect(() => {
    editorRef.current?.updateOptions({ ariaLabel: label });
  }, [label, state]);
  if (state === "error") return <>
    <p role="alert">{t("Editor unavailable. Using plain text.", "Editor indisponível. Usando texto simples.")}</p>
    <textarea aria-label={label} defaultValue={initial}
      onChange={e => onChange(e.target.value)} />
  </>;
  return <>
    {state === "loading" && <p>{t("Loading editor…", "Carregando editor…")}</p>}
    <div className="editor" ref={host} />
  </>;
}
