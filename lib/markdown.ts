// A plain-text version of the homepage for agents that send `Accept: text/markdown`.
// Built from the same content as the page, so the two never drift apart.

import { certificates, contact, education, projects, roles, skills } from "./content";

const site = "https://sagarhedaoo.com";
const abs = (href: string) => (href.startsWith("/") ? site + href : href);

export function portfolioMarkdown() {
  const out: string[] = [
    "# Sagar Hedaoo, AI and data engineer",
    "",
    "I build AI and data systems, and the interfaces people use to trust them.",
    "Senior full-stack and Databricks engineer at Scalata AI. Knowledge graphs, RAG, agents, lakehouse pipelines and the React front ends on top.",
    "",
    `- Email: ${contact.email}`,
    `- GitHub: ${contact.github}`,
    `- LinkedIn: ${contact.linkedin}`,
    `- Résumé (PDF): ${abs(contact.resume)}`,
    "",
    "## Experience",
  ];

  for (const r of roles) {
    out.push("", `### ${r.title}, ${r.org} (${r.period})`, "", ...r.points.map((p) => `- ${p}`));
  }

  out.push("", "## Projects");
  for (const p of projects.filter((p) => p.kind === "project")) {
    out.push("", `### ${p.title}`, "", p.summary);
    if (p.points) out.push("", ...p.points.map((pt) => `- ${pt}`));
    out.push("", `Stack: ${p.stack.map(skillLabel).join(", ")}`);
    if (p.links.length) out.push("", p.links.map((l) => `[${l.label}](${l.href})`).join(" · "));
  }

  out.push("", "## Open source");
  for (const p of projects.filter((p) => p.kind === "oss")) {
    const link = p.links[0] ? ` ([${p.links[0].label}](${p.links[0].href}))` : "";
    out.push(`- **${p.title}**: ${p.summary}${link}`);
  }

  out.push("", "## Skills");
  for (const group of new Set(skills.map((s) => s.group))) {
    out.push(`- **${group}**: ${skills.filter((s) => s.group === group).map((s) => s.label).join(", ")}`);
  }

  out.push("", "## Education", ...education.map((e) => `- ${e.degree}, ${e.school} (${e.year})${e.note ? `. ${e.note}` : ""}`));
  out.push("", "## Certificates", ...certificates.map((c) => `- ${c.title}, ${c.issuer} (${c.year})`));

  return out.join("\n") + "\n";
}

function skillLabel(id: string) {
  return skills.find((s) => s.id === id)?.label ?? id;
}
