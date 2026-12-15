import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { loadActiveDocument, serializeCompactTree } from "./bridge.js";

const server = new McpServer({
  name: "onnidesign-mcp",
  version: "0.1.0",
});

server.tool(
  "canvas.get_tree",
  "Return a compact JSON tree of the active page or specified root node to minimize token usage.",
  {
    rootId: z.string().optional().describe("Optional root node ID; defaults to the active page."),
    depth: z.number().int().min(1).max(10).default(3).describe("Maximum traversal depth."),
  },
  async ({ rootId, depth }) => {
    const doc = await loadActiveDocument();
    const targetRoot = rootId ?? doc.activePageId;
    const tree = serializeCompactTree(doc, targetRoot, depth);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              projectId: doc.projectId,
              mode: doc.activeMode,
              activePageId: doc.activePageId,
              tree,
            },
            null,
            2
          ),
        },
      ],
    };
  }
);

server.tool(
  "canvas.get_node",
  "Return full details for a single node by ID.",
  {
    nodeId: z.string().min(1).describe("The node ID to inspect."),
  },
  async ({ nodeId }) => {
    const doc = await loadActiveDocument();
    const node = doc.nodes[nodeId] ?? null;
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ node }, null, 2),
        },
      ],
    };
  }
);

server.tool(
  "project.list_pages",
  "List all pages in the currently open OnniDesign project.",
  {},
  async () => {
    const doc = await loadActiveDocument();
    const pages = doc.pages.map((id) => ({
      id,
      name: doc.nodes[id]?.name ?? id,
      active: id === doc.activePageId,
    }));

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify({ pages }, null, 2),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Failed to start OnniDesign MCP server:", err);
  process.exit(1);
});
