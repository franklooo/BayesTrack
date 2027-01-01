"use client";
import { useLang, setLang } from "./i18n";

/** A small segmented switch with a sliding thumb; used in Preferences and the app menu. */
export function LangSwitch({ compact = false }: { compact?: boolean }) {
  const l = useLang();
  return (
    <div className={`lang-switch ${compact ? "lang-switch-compact" : ""}`} role="group" aria-label="Language">
      <span className="lang-thumb" data-lang={l} aria-hidden="true" />
      <button type="button" aria-pressed={l === "en"} onClick={() => setLang("en")}>EN</button>
      <button type="button" aria-pressed={l === "zh"} onClick={() => setLang("zh")}>中文</button>
    </div>
  );
}
