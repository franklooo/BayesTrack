"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

/**
 * BayesTrack's mascot: "byte" from the open-source agent-avatar package (MIT, zeeli-dev/agent-avatar) —
 * a plush toy drawn live with WebGL2, six states, twelve colours, lite mode at 32px and below.
 * He wears `sky` blue to sit next to the brand navy + #0066ff, and falls back to a plain round friend
 * without WebGL2 (the package does that itself).
 *
 * Our five states map onto the package's six:
 * idle → idle · thinking → working (typing dots) · working → working · done → done · limit → error
 */

export type BayesTrackMascotState = "idle" | "thinking" | "working" | "done" | "limit";

export const FROG_MASCOT_STATES: readonly { id: BayesTrackMascotState; label: string }[] = [
  { id: "idle", label: "Idle" },
  { id: "thinking", label: "Thinking" },
  { id: "working", label: "Working" },
  { id: "done", label: "Done" },
  { id: "limit", label: "At limit" },
];

const DEFAULT_STATUS: Record<BayesTrackMascotState, string | null> = {
  idle: null,
  thinking: "Thinking…",
  working: "Working…",
  done: null,
  limit: null,
};

const AVATAR_STATE: Record<BayesTrackMascotState, string> = {
  idle: "idle",
  thinking: "working",
  working: "working",
  done: "done",
  limit: "error",
};

/** The character and colour from agent-avatar; change these two to dress him differently. */
const VARIANT = "byte";
const COLOR = "sky";

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

const CSS = `
.bt-pill { border: 1px solid var(--color-line); background: var(--color-raised); color: var(--color-fg); }
.bt-status { color: var(--color-mut); }
`;

export interface BayesTrackMascotProps {
  state?: BayesTrackMascotState;
  /** CSS pixels: his box is square. At 32px and below agent-avatar draws lite. */
  size?: number;
  /** The name on his pill. */
  name?: string;
  /** Show the pill under him (hide the package's own corner badge, since the pill says the state). */
  showTag?: boolean;
  /** What the pill says in each state; null keeps it closed. */
  statusLabels?: Partial<Record<BayesTrackMascotState, string | null>>;
  /** Follow the pointer (agent-avatar's `watch`). Motion also follows prefers-reduced-motion. */
  followPointer?: boolean;
  className?: string;
}

export function BayesTrackMascot({
  state = "idle",
  size = 240,
  name = "BayesTrack",
  showTag = true,
  statusLabels,
  followPointer = false,
  className = "",
}: BayesTrackMascotProps) {
  const labels = { ...DEFAULT_STATUS, ...statusLabels };
  const status = labels[state] ?? null;
  const label = `${name}${status ? `, ${status}` : ""}`;
  const hostRef = useRef<HTMLDivElement>(null);

  // The package registers a custom element; mount it by hand so React never owns it.
  useEffect(() => {
    let alive = true;
    const host = hostRef.current;
    if (!host) return;
    const montage = async () => {
      await import("agent-avatar");
      if (!alive) return;
      let el = host.querySelector("agent-avatar") as HTMLElement | null;
      if (!el) {
        el = document.createElement("agent-avatar");
        el.style.cssText = "display:block;width:100%;height:100%";
        host.append(el);
      }
      el.setAttribute("variant", VARIANT);
      el.setAttribute("color", COLOR);
      el.setAttribute("state", AVATAR_STATE[state]);
      el.setAttribute("size", String(size));
      el.setAttribute("label", label);
      if (showTag) el.setAttribute("badge", "off");
      else el.removeAttribute("badge");
      if (followPointer) el.setAttribute("watch", "");
      else el.removeAttribute("watch");
    };
    void montage();
    return () => {
      alive = false;
    };
  }, [state, size, followPointer, showTag, label]);

  const shownStatus = useRef(status);
  if (status) shownStatus.current = status;
  const font = clamp(size * 0.11, 12, 36);
  const wrap: CSSProperties = { width: size, maxWidth: "100%" };

  return (
    <div className={`inline-flex flex-col items-center ${className}`} style={wrap}>
      <style>{CSS}</style>
      <div ref={hostRef} style={{ width: "100%", aspectRatio: "1 / 1" }} />

      {showTag && (
        <div
          aria-hidden="true"
          className="bt-pill relative z-10 flex flex-col items-center"
          style={{
            marginTop: -size * 0.14,
            borderRadius: font * 0.3,
            padding: `${font * 0.4}px ${font * 0.85}px`,
            minWidth: font * 4.2,
          }}
        >
          <span className="block font-medium" style={{ fontSize: font, lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            {name}
          </span>
          <div
            className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
            style={{ gridTemplateRows: status ? "1fr" : "0fr", opacity: status ? 1 : 0 }}
          >
            <div className="overflow-hidden">
              <span className="bt-status block whitespace-nowrap text-center" style={{ fontSize: font * 0.84, lineHeight: 1.3, paddingTop: font * 0.12 }}>
                {shownStatus.current}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BayesTrackMascot;
