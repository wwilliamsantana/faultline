"use client";

import { useEffect, useRef, useState } from "react";
import type { editor } from "monaco-editor/editor/editor.api";

export function Editor({ initial, onChange }: { initial: string; onChange: (code: string) => void }) {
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
      instance.onDidChangeModelContent(() => onChange(instance!.getValue()));
      setState("ready");
    }
    mount().catch(() => { if (!disposed) setState("error"); });
    return () => {
      disposed = true;
      const model = instance?.getModel();
      instance?.dispose();
      model?.dispose();
    };
  }, [initial, onChange]);
  if (state === "error") return <>
    <p role="alert">Editor unavailable. Using plain text.</p>
    <textarea aria-label="JavaScript editor" defaultValue={initial}
      onChange={e => onChange(e.target.value)} />
  </>;
  return <>
    {state === "loading" && <p>Loading editor…</p>}
    <div className="editor" ref={host} />
  </>;
}
