"use client";

import { useEffect } from "react";
import { contact, projects, roles, skills } from "@/lib/content";
import { portfolioMarkdown } from "@/lib/markdown";

// Exposes the portfolio to in-browser AI agents through WebMCP
// (https://webmachinelearning.github.io/webmcp/). A no-op in browsers without it.

type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  execute: (input: Record<string, unknown>) => Promise<unknown> | unknown;
};
type ModelContext = { registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => Promise<void> | void };

const text = (value: unknown) => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
});

const tools: Tool[] = [
  {
    name: "get_portfolio",
    description: "Get Sagar Hedaoo's full portfolio as markdown: experience, projects, skills, education and certificates.",
    inputSchema: { type: "object", properties: {} },
    execute: () => text(portfolioMarkdown()),
  },
  {
    name: "search_portfolio",
    description: "Find Sagar Hedaoo's roles, projects and skills that match a technology or topic, such as 'RAG' or 'Databricks'.",
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "Technology, skill or topic to look for." } },
      required: ["query"],
    },
    execute: ({ query }) => {
      const q = String(query ?? "").toLowerCase();
      const skillHits = skills.filter((s) => `${s.label} ${s.note}`.toLowerCase().includes(q));
      const ids = new Set(skillHits.map((s) => s.id));
      const matches = (stack: string[], ...fields: string[]) =>
        stack.some((id) => ids.has(id)) || fields.join(" ").toLowerCase().includes(q);
      return text({
        skills: skillHits.map(({ label, group, note }) => ({ label, group, note })),
        roles: roles
          .filter((r) => matches(r.stack, r.org, r.title, ...r.points))
          .map(({ org, title, period, points }) => ({ org, title, period, points })),
        projects: projects
          .filter((p) => matches(p.stack, p.title, p.summary, ...(p.points ?? [])))
          .map(({ title, kind, summary, links }) => ({ title, kind, summary, links })),
      });
    },
  },
  {
    name: "get_contact",
    description: "Get Sagar Hedaoo's email, GitHub, LinkedIn and résumé links.",
    inputSchema: { type: "object", properties: {} },
    execute: () => text({ ...contact, resume: new URL(contact.resume, location.origin).href }),
  },
];

export default function WebMcp() {
  useEffect(() => {
    const ctx = (document as Document & { modelContext?: ModelContext }).modelContext;
    if (!ctx?.registerTool) return;
    const controller = new AbortController();
    for (const tool of tools) {
      Promise.resolve(ctx.registerTool(tool, { signal: controller.signal })).catch(() => {});
    }
    return () => controller.abort();
  }, []);
  return null;
}
