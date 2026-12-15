import { readFile } from "node:fs/promises";
import { join } from "node:path";
import {
  createSampleDocument,
  DesignDocumentSchema,
  type DesignDocument,
  type DesignNode,
} from "@onnidesign/schema";

/**
 * Document bridge for the MCP sidecar.
 * Phase 0 reads `design.json` from ONNIDESIGN_PROJECT_DIR (or falls back to the sample document).
 * Phase 1 will connect over localhost WebSocket / Tauri IPC to the live Yjs Document Store.
 */
export async function loadActiveDocument(): Promise<DesignDocument> {
  const projectDir = process.env.ONNIDESIGN_PROJECT_DIR;
  if (!projectDir) {
    return createSampleDocument();
  }

  try {
    const raw = await readFile(join(projectDir, "design.json"), "utf8");
    return DesignDocumentSchema.parse(JSON.parse(raw));
  } catch {
    return createSampleDocument();
  }
}

export interface CompactTreeNode {
  id: string;
  type: DesignNode["type"];
  name?: string;
  bounds?: { x?: number; y?: number; w: number; h: number };
  fill?: string;
  children?: CompactTreeNode[];
}

export function serializeCompactTree(
  doc: DesignDocument,
  rootId: string,
  maxDepth: number,
  currentDepth = 0
): CompactTreeNode | null {
  const node = doc.nodes[rootId];
  if (!node) return null;

  const compact: CompactTreeNode = {
    id: node.id,
    type: node.type,
    ...(node.name ? { name: node.name } : {}),
    ...(node.layout
      ? {
          bounds: {
            ...(node.layout.x !== undefined ? { x: node.layout.x } : {}),
            ...(node.layout.y !== undefined ? { y: node.layout.y } : {}),
            w: node.layout.w,
            h: node.layout.h,
          },
        }
      : {}),
    ...(node.style?.fill ? { fill: node.style.fill } : {}),
  };

  if (currentDepth < maxDepth && node.children.length > 0) {
    compact.children = node.children
      .map((childId) => serializeCompactTree(doc, childId, maxDepth, currentDepth + 1))
      .filter((child): child is CompactTreeNode => child !== null);
  }

  return compact;
}
