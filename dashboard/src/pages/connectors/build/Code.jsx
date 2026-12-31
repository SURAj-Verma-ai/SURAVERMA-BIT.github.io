import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { highlight } from "./highlight.js";

const Language = createContext(null);
const LANGUAGES = [["python", "Python"], ["js", "Node.js"]];

/** One language for the whole page. What was pressed stays where it is while the code around it changes length. */
export function LanguageChoice({ children }) {
  const [language, set] = useState("python");
  const choose = (next, pressed) => {
    const before = pressed.getBoundingClientRect().top;
    flushSync(() => set(next));
    window.scrollBy({ top: pressed.getBoundingClientRect().top - before, behavior: "instant" });
  };
  return <Language.Provider value={{ language, choose }}>{children}</Language.Provider>;
}

function Coloured({ code, lang }) {
  const pieces = useMemo(() => highlight(code, lang), [code, lang]);
  return pieces.map(([kind, text], i) => kind ? <span className={`t-${kind}`} key={i}>{text}</span> : text);
}

const numbered = (code) => code.split("\n").map((_, i) => i + 1).join("\n");

/** The page as published holds both languages, for readers without JavaScript. In the browser only the one shown is kept. */
const PUBLISHING = typeof window === "undefined";

/** A code panel: one file { name, lang, code }, or the same thing in Python and Node.js, following the page's choice.
 *  Copy takes exactly what is shown; if the browser refuses, the code is selected instead. */
export function Code({ title, files, numbers = false, wrap = false }) {
  const page = useContext(Language);
  const [said, setSaid] = useState("Copy");
  const shown = files.length > 1 ? LANGUAGES.findIndex(([id]) => id === page.language) : 0;
  const panel = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => setSaid("Copy"), [shown]);

  const copy = async () => {
    let done = "Copied";
    try { await navigator.clipboard.writeText(files[shown].code); }
    catch { window.getSelection()?.selectAllChildren(panel.current.querySelector("pre code")); done = "Selected"; }
    setSaid(done);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid("Copy"), 1800);
  };

  return (
    <figure className="dx-panel" ref={panel}>
      <figcaption>
        <span className="dx-file">{title ?? files[shown].name}</span>
        {files.length > 1 && (
          <span className="dx-tabs" role="group" aria-label="Language">
            {LANGUAGES.map(([id, name], i) => (
              <button type="button" key={id} aria-pressed={i === shown} onClick={(e) => page.choose(id, e.currentTarget)}>{name}</button>
            ))}
          </span>
        )}
        <button type="button" className="dx-copy" data-done={said !== "Copy"} onClick={copy}
          aria-label={said === "Copy" ? `Copy ${title ?? files[shown].name}` : said}>
          <svg viewBox="0 0 16 16" aria-hidden="true">
            {said === "Copy"
              ? <><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5v-.2A1.3 1.3 0 0 0 9.2 2H3.8A1.3 1.3 0 0 0 2.5 3.3V9a1.3 1.3 0 0 0 1.3 1.3H4" /></>
              : <path d="m3.5 8.5 3 3 6-7" />}
          </svg>
          <span>{said}</span>
        </button>
      </figcaption>
      {files.map((file, i) => (PUBLISHING || i === shown) && (
        <pre key={i} hidden={i !== shown} data-wrap={wrap} tabIndex={0}>
          {numbers && <span className="dx-numbers" aria-hidden="true">{numbered(file.code)}</span>}
          <code><Coloured code={file.code} lang={file.lang} /></code>
        </pre>
      ))}
    </figure>
  );
}
