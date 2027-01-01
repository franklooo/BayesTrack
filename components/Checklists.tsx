"use client";
// Project checklists: the development roadmap now; the recurring ops sheet comes next.
import { useEffect, useState } from "react";
import { rpc, type Ctx, type Project } from "./api";
import { Empty, Icon, Progress, sure } from "./ui";
import { t, tf } from "./i18n";

export type ChecklistItem = {
  id: number; project_id: number; kind: "roadmap" | "ops"; title: string; notes: string; phase: string; cadence: string;
  issue_id: number | null; issue_ref: string | null; rank: number; done_at: string; created: string;
  period: string; done: boolean; streak: number;
};

const card = "space-y-3 rounded-2xl border border-line bg-bg p-4";

function groupByPhase(items: ChecklistItem[]) {
  const groups = new Map<string, ChecklistItem[]>();
  for (const item of items) {
    const key = item.phase.trim();
    const list = groups.get(key) ?? [];
    list.push(item);
    groups.set(key, list);
  }
  return groups;
}

/** The development roadmap: one-off items grouped by phase, ticked as they ship. */
export function ChecklistPage({ ctx, project, open }: { ctx: Ctx; project: Project; open: (id: number) => void }) {
  const [items, setItems] = useState<ChecklistItem[] | null>(null);
  const [title, setTitle] = useState("");
  const [phase, setPhase] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    rpc<ChecklistItem[]>("list_checklists", { project_id: project.id, kind: "roadmap" }).then(setItems).catch(ctx.fail);
  }, [project.id, ctx.version]);

  const rows = items ?? [];
  const done = rows.filter((i) => i.done).length;
  const groups = groupByPhase(rows);
  const phases = [...groups.keys()].filter(Boolean);

  const toggle = (item: ChecklistItem) => {
    ctx.act(item.done ? "untick_checklist" : "tick_checklist", { id: item.id }).catch(() => {});
  };
  const remove = async (item: ChecklistItem) => {
    if (await sure(tf("Delete \"{title}\"?", { title: item.title }), t("Delete"))) ctx.act("delete_checklist_item", { id: item.id }).catch(() => {});
  };
  const add = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!title.trim()) return;
    ctx.act("add_checklist_item", { project_id: project.id, kind: "roadmap", title: title.trim(), phase: phase.trim(), notes: notes.trim() })
      .then(() => { setTitle(""); setNotes(""); }).catch(() => {});
  };

  return (
    <div className="mx-auto max-w-3xl space-y-4 p-6">
      <section className={card}>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-semibold text-fg">{t("Roadmap checklist")}</h2>
            <p className="text-xs text-mut">{t("One-off milestones and phases, ticked as they ship.")}</p>
          </div>
          <p className="shrink-0 text-right"><span className="text-2xl font-semibold text-fg">{done}</span><span className="text-base text-mut">/{rows.length}</span></p>
        </div>
        <Progress value={done} max={rows.length || 1} label={t("Progress")} />
      </section>

      {items !== null && rows.length === 0 && (
        <Empty kind="documents" text={t("No roadmap items yet")} hint={t("Add the milestones and phases you are working through; tick them as they ship.")} />
      )}

      {[...groups.entries()].map(([name, list]) => {
        const phaseDone = list.filter((i) => i.done).length;
        return (
          <section key={name || "_"} className={card}>
            <h3 className="flex items-center justify-between gap-2 font-semibold text-fg">
              <span className="truncate">{name || t("General")}</span>
              <span className="shrink-0 text-xs font-normal text-mut">{phaseDone}/{list.length}</span>
            </h3>
            <ul className="space-y-0.5">
              {list.map((item) => (
                <li key={item.id} className="group flex items-start gap-2 rounded-md px-1 py-1 hover:bg-hover">
                  <input type="checkbox" className="mt-0.5 size-4 shrink-0 cursor-pointer" checked={item.done} onChange={() => toggle(item)} aria-label={item.title} />
                  <div className="min-w-0 flex-1">
                    <p className={`wrap-anywhere text-sm ${item.done ? "text-ash line-through" : "text-fg"}`}>{item.title}</p>
                    {item.notes && <p className="wrap-anywhere text-xs text-mut">{item.notes}</p>}
                  </div>
                  {item.issue_ref && (
                    <button type="button" className="pill shrink-0 cursor-pointer font-mono hover:text-fg" title={t("Open the linked issue")}
                      onClick={() => item.issue_id && open(item.issue_id)}>{item.issue_ref}</button>
                  )}
                  <button type="button" className="iconbtn size-5 opacity-0 group-hover:opacity-100 focus:opacity-100" aria-label={tf("Delete \"{title}\"", { title: item.title })} onClick={() => void remove(item)}>
                    <Icon name="close" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      <form className={card} onSubmit={add}>
        <h3 className="font-semibold text-fg">{t("Add an item")}</h3>
        <div className="flex flex-wrap gap-2">
          <input className="input min-w-48 flex-1" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t("What needs to be done?")} aria-label={t("Item title")} required maxLength={300} />
          <input className="input w-44" value={phase} onChange={(e) => setPhase(e.target.value)} list="checklist-phases" placeholder={t("Phase (e.g. Now, Phase 2)")} aria-label={t("Phase")} maxLength={80} />
          <datalist id="checklist-phases">{phases.map((p) => <option key={p} value={p} />)}</datalist>
          <button className="btn2 shrink-0">{t("Add")}</button>
        </div>
        <input className="input w-full" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t("Note (optional)")} aria-label={t("Note (optional)")} maxLength={5000} />
      </form>
    </div>
  );
}

/** A small card for the project overview: roadmap progress and the next open items. */
export function ChecklistCard({ ctx, project, goto }: { ctx: Ctx; project: Project; goto: () => void }) {
  const [items, setItems] = useState<ChecklistItem[] | null>(null);
  useEffect(() => {
    rpc<ChecklistItem[]>("list_checklists", { project_id: project.id, kind: "roadmap" }).then(setItems).catch(() => setItems([]));
  }, [project.id, ctx.version]);
  const rows = items ?? [];
  const done = rows.filter((i) => i.done).length;
  const next = rows.filter((i) => !i.done).slice(0, 3);
  if (items === null || rows.length === 0) return null;
  return (
    <div className="mx-auto max-w-5xl px-6 pt-4">
      <button type="button" className="block w-full cursor-pointer rounded-2xl border border-line bg-bg p-4 text-left hover:border-smoke" onClick={goto}>
        <p className="flex items-center gap-2 font-medium text-fg">{t("Roadmap checklist")}<span className="ml-auto text-xs text-mut">{done}/{rows.length} →</span></p>
        <div className="mt-2 space-y-1">
          <Progress value={done} max={rows.length || 1} />
          {next.map((item) => <p key={item.id} className="truncate text-xs text-mut">· {item.phase ? `${item.phase} · ` : ""}{item.title}</p>)}
        </div>
      </button>
    </div>
  );
}
