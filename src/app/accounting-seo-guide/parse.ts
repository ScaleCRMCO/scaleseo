import fs from "fs";
import path from "path";

/* Tiny Markdown parser for the guide (content.md holds the copy verbatim).
   Supports ## / ###, paragraphs, - lists, 1. lists, - [ ] checklists,
   pipe tables, ---, and :::name markers for custom figures. */
export type Block =
  | { t: "h2"; text: string; id: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "check"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "fig"; name: string }
  | { t: "refs"; items: { title: string; href: string }[] };

export const slugify = (t: string) => t.replace(/\*\*/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function loadGuide(): Block[] {
  const md = fs.readFileSync(path.join(process.cwd(), "src/app/accounting-seo-guide/content.md"), "utf8");
  const lines = md.split("\n");
  const out: Block[] = [];
  let i = 0;
  const cells = (l: string) => l.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
  while (i < lines.length) {
    const l = lines[i];
    const tr = l.trim();
    if (!tr || tr === "---") { i++; continue; }
    if (tr.startsWith(":::")) { out.push({ t: "fig", name: tr.slice(3) }); i++; continue; }
    if (tr.startsWith("## ")) { const text = tr.slice(3); out.push({ t: "h2", text, id: slugify(text) }); i++; continue; }
    if (tr.startsWith("### ")) { out.push({ t: "h3", text: tr.slice(4) }); i++; continue; }
    if (tr.startsWith("|")) {
      const head = cells(tr); i += 2; const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(cells(lines[i])); i++; }
      out.push({ t: "table", head, rows }); continue;
    }
    if (tr.startsWith("- [ ] ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- [ ] ")) { items.push(lines[i].trim().slice(6)); i++; }
      out.push({ t: "check", items }); continue;
    }
    if (tr.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("- ")) { items.push(lines[i].trim().slice(2)); i++; }
      out.push({ t: "ul", items }); continue;
    }
    if (/^\d+\.\s/.test(tr)) {
      // Numbered list; "1. **Title**" followed by an indented URL line = source reference
      if (/^\d+\.\s\*\*/.test(tr) && lines[i + 1]?.trim().startsWith("http")) {
        const items: { title: string; href: string }[] = [];
        while (i < lines.length && (/^\d+\.\s\*\*/.test(lines[i].trim()) || !lines[i].trim())) {
          const m = lines[i].trim().match(/^\d+\.\s\*\*(.+?)\*\*/);
          if (m) { items.push({ title: m[1], href: lines[i + 1].trim() }); i += 2; } else i++;
        }
        out.push({ t: "refs", items }); continue;
      }
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^\d+\.\s/, "")); i++; }
      out.push({ t: "ol", items }); continue;
    }
    const buf: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |- |\||:::|---|\d+\.\s)/.test(lines[i].trim())) { buf.push(lines[i].trim()); i++; }
    out.push({ t: "p", text: buf.join(" ") });
  }
  return out;
}

export const plainText = (blocks: Block[]) =>
  blocks.map((b) => ("text" in b ? b.text : "items" in b ? b.items.map((x) => (typeof x === "string" ? x : x.title)).join(" ") : "")).join(" ");
