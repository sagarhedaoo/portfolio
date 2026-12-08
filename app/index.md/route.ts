import { portfolioMarkdown } from "@/lib/markdown";

export const dynamic = "force-static";

// Served at /index.md, and at / when the request asks for text/markdown (see next.config.mjs).
export function GET() {
  const body = portfolioMarkdown();
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "x-markdown-tokens": String(Math.ceil(body.length / 4)),
      Vary: "Accept",
    },
  });
}
