import { create } from "zustand";
import * as Y from "yjs";
import { createSampleDocument, type DesignDocument } from "@onnidesign/schema";
import type { AgentProviderId } from "@onnidesign/agent-bridge";

export type AppTheme = "pure-white" | "ice-blue";
export type ActiveTool = "select" | "frame" | "rect" | "ellipse" | "text" | "sketch" | "image" | "uml-class" | "uml-edge";

interface DocumentState {
  ydoc: Y.Doc;
  undoManager: Y.UndoManager;
  document: DesignDocument;
  theme: AppTheme;
  selectedNodeId: string | null;
  activeTool: ActiveTool;
  activeAgent: AgentProviderId;
  zoom: number;
  setTheme: (theme: AppTheme) => void;
  setMode: (mode: "ui" | "uml") => void;
  selectNode: (nodeId: string | null) => void;
  setActiveTool: (tool: ActiveTool) => void;
  setActiveAgent: (agent: AgentProviderId) => void;
  setZoom: (zoom: number) => void;
  runAgentTransaction: (origin: string, updater: (doc: DesignDocument) => DesignDocument) => void;
  undo: () => void;
  redo: () => void;
}

const initialYDoc = new Y.Doc();
const yRoot = initialYDoc.getMap<string>("document");
const initialSample = createSampleDocument();
yRoot.set("json", JSON.stringify(initialSample));
const initialUndoManager = new Y.UndoManager(yRoot);

export const useDocumentStore = create<DocumentState>((set, get) => ({
  ydoc: initialYDoc,
  undoManager: initialUndoManager,
  document: initialSample,
  theme: "pure-white",
  selectedNodeId: "btn_login",
  activeTool: "select",
  activeAgent: "claude-code",
  zoom: 0.75,

  setTheme: (theme) => set({ theme }),

  setMode: (mode) =>
    set((state) => ({
      document: { ...state.document, activeMode: mode },
    })),

  selectNode: (selectedNodeId) => set({ selectedNodeId }),
  setActiveTool: (activeTool) => set({ activeTool }),
  setActiveAgent: (activeAgent) => set({ activeAgent }),
  setZoom: (zoom) => set({ zoom: Math.min(2, Math.max(0.25, zoom)) }),

  runAgentTransaction: (origin, updater) => {
    const { ydoc, document } = get();
    const next = updater(document);
    ydoc.transact(() => {
      ydoc.getMap<string>("document").set("json", JSON.stringify(next));
    }, origin);
    set({ document: next });
  },

  undo: () => {
    const { undoManager, ydoc } = get();
    undoManager.undo();
    const raw = ydoc.getMap<string>("document").get("json");
    if (raw) {
      set({ document: JSON.parse(raw) as DesignDocument });
    }
  },

  redo: () => {
    const { undoManager, ydoc } = get();
    undoManager.redo();
    const raw = ydoc.getMap<string>("document").get("json");
    if (raw) {
      set({ document: JSON.parse(raw) as DesignDocument });
    }
  },
}));
