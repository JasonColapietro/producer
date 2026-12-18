import { GET as llmsTxt } from "../llms.txt/route";

// Agents probe /agents.md (and /AGENTS.md, rewritten here in next.config).
// Serve the llms.txt body itself, so the two cannot drift, as markdown and
// noindex so the alias does not compete with llms.txt in search.
export async function GET() {
  const body = await (await llmsTxt()).text();
  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
