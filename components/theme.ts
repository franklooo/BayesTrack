"use client";
import { useEffect, useState } from "react";

/** "system" follows the computer's light/dark setting. */
export type Theme = "system" | "light" | "dark";

const KEY = "theme";

export function storedTheme(): Theme {
  try {
    const v = localStorage.getItem(KEY);
    return v === "light" || v === "dark" || v === "system" ? v : "dark";
  } catch {
    return "dark";
  }
}

export function resolvedTheme(t: Theme): "light" | "dark" {
  if (t !== "system") return t;
  return typeof matchMedia === "function" && matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

/** The daylight theme is the `.light` class on <html>; dark stays the default. */
export function applyTheme(t: Theme) {
  const r = resolvedTheme(t);
  document.documentElement.classList.toggle("light", r === "light");
  document.documentElement.style.colorScheme = r;
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("system");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setTheme(storedTheme());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    applyTheme(theme);
    try {
      localStorage.setItem(KEY, theme);
    } catch {}
    if (theme !== "system") return;
    const mq = matchMedia("(prefers-color-scheme: light)");
    const onChange = () => applyTheme("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [theme, ready]);
  return [theme, setTheme] as const;
}
