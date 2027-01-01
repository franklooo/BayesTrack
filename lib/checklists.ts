// Project checklists: roadmap items (grouped by phase) and recurring ops items (daily/weekly/monthly/adhoc).
import { today } from "./youtube.ts";

export const CHECKLIST_KINDS = ["roadmap", "ops"];
export const CHECKLIST_CADENCES = ["daily", "weekly", "monthly", "adhoc"];

const DAY_MS = 86_400_000;

/** ISO-8601 week key (YYYY-Www) derived from a YYYY-MM-DD date string using UTC arithmetic. */
export function isoWeek(dateStr: string): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDay() || 7; // Mon=1 .. Sun=7
  d.setUTCDate(d.getUTCDate() + 4 - day); // nearest Thursday determines the ISO year
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d.getTime() - yearStart.getTime()) / DAY_MS) + 1) / 7);
  return `${d.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

/** Period key for a checklist cadence at a given YYYY-MM-DD date (defaults to local today). */
export function periodOf(cadence: string, dateStr = today()): string {
  if (cadence === "daily") return dateStr;
  if (cadence === "weekly") return isoWeek(dateStr);
  if (cadence === "monthly") return dateStr.slice(0, 7);
  return "once";
}

/** Previous period key for recurring cadences, or null for non-recurring items. */
export function prevPeriod(cadence: string, period: string): string | null {
  if (cadence === "daily") {
    const d = new Date(`${period}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - 1);
    return d.toISOString().slice(0, 10);
  }
  if (cadence === "weekly") {
    const m = /^(\d{4})-W(\d{2})$/.exec(period);
    if (!m) return null;
    const year = Number(m[1]), week = Number(m[2]);
    // Jan 4 is always in ISO week 1; step to Monday of week 1, then offset by (week - 2) * 7 days.
    const jan4 = new Date(Date.UTC(year, 0, 4));
    const mon1 = new Date(jan4.getTime() - ((jan4.getUTCDay() || 7) - 1) * DAY_MS);
    const prevMon = new Date(mon1.getTime() + (week - 2) * 7 * DAY_MS);
    return isoWeek(prevMon.toISOString().slice(0, 10));
  }
  if (cadence === "monthly") {
    const m = /^(\d{4})-(\d{2})$/.exec(period);
    if (!m) return null;
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 2, 1));
    return d.toISOString().slice(0, 7);
  }
  return null;
}

/** Validates an explicit period string against the item's cadence. */
export function isValidPeriod(cadence: string, period: string): boolean {
  if (cadence === "daily") return /^\d{4}-\d{2}-\d{2}$/.test(period);
  if (cadence === "weekly") return /^\d{4}-W(0[1-9]|[1-4]\d|5[0-3])$/.test(period);
  if (cadence === "monthly") return /^\d{4}-(0[1-9]|1[0-2])$/.test(period);
  return period === "once";
}

/** Consecutive completed periods ending at currentPeriod (or the previous one if not ticked yet). */
export function streakOf(cadence: string, ticked: Set<string>, currentPeriod: string): number {
  if (!["daily", "weekly", "monthly"].includes(cadence)) return 0;
  let cursor: string | null = ticked.has(currentPeriod) ? currentPeriod : prevPeriod(cadence, currentPeriod);
  let count = 0;
  while (cursor && ticked.has(cursor) && count < 3660) {
    count++;
    cursor = prevPeriod(cadence, cursor);
  }
  return count;
}
