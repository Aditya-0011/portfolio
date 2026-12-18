import { handleMcp, mcpHeaders } from "@/lib/mcp";

export async function POST(req: Request) {
  return handleMcp(req);
}

export function GET() {
  return new Response(
    "This is a Model Context Protocol server. Add this URL to your AI assistant as an HTTP MCP server.\n",
    {
      status: 405,
      headers: mcpHeaders({
        Allow: "POST, OPTIONS",
        "Content-Type": "text/plain; charset=utf-8",
      }),
    },
  );
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers: mcpHeaders() });
}
