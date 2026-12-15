import { useEffect } from "react";
import {
  MousePointer2,
  Hash,
  Square,
  Circle,
  Type,
  PenTool,
  Image as ImageIcon,
  Box,
  ArrowUpRight,
} from "lucide-react";
import { AGENT_REGISTRY, type AgentProviderId } from "@onnidesign/agent-bridge";
import { useDocumentStore, type ActiveTool } from "./store/documentStore";

const TOOLS: { id: ActiveTool; label: string; icon: typeof MousePointer2 }[] = [
  { id: "select", label: "Chọn (V)", icon: MousePointer2 },
  { id: "frame", label: "Khung (F)", icon: Hash },
  { id: "rect", label: "Hình chữ nhật (R)", icon: Square },
  { id: "ellipse", label: "Hình tròn (O)", icon: Circle },
  { id: "text", label: "Chữ (T)", icon: Type },
  { id: "sketch", label: "Bút phác thảo (P)", icon: PenTool },
  { id: "image", label: "Ảnh (I)", icon: ImageIcon },
  { id: "uml-class", label: "Lớp UML", icon: Box },
  { id: "uml-edge", label: "Quan hệ UML", icon: ArrowUpRight },
];

export function App() {
  const {
    document,
    theme,
    selectedNodeId,
    activeTool,
    activeAgent,
    zoom,
    setTheme,
    setMode,
    selectNode,
    setActiveTool,
    setActiveAgent,
    setZoom,
  } = useDocumentStore();

  useEffect(() => {
    window.document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const selectedNode = selectedNodeId ? document.nodes[selectedNodeId] : null;
  const activeTokens = document.tokens[document.activeTokenSet];

  return (
    <div className="workspace-shell">
      {/* 1. TopBar */}
      <header className="topbar">
        <div className="topbar-group">
          <strong>OnniDesign</strong>
          <span style={{ color: "var(--text-secondary)" }}>· {document.name}</span>
        </div>

        <div className="segmented" role="tablist" aria-label="Chế độ làm việc">
          <button
            className={document.activeMode === "ui" ? "active" : ""}
            onClick={() => setMode("ui")}
          >
            Giao diện
          </button>
          <button
            className={document.activeMode === "uml" ? "active" : ""}
            onClick={() => setMode("uml")}
          >
            UML
          </button>
        </div>

        <div className="topbar-group">
          <div className="segmented" role="group" aria-label="Tông màu">
            <button
              className={theme === "pure-white" ? "active" : ""}
              onClick={() => setTheme("pure-white")}
            >
              Trắng tinh
            </button>
            <button
              className={theme === "ice-blue" ? "active" : ""}
              onClick={() => setTheme("ice-blue")}
            >
              Trắng xanh
            </button>
          </div>
          <button className="btn">Xem trước</button>
          <button className="btn btn-primary">Xuất</button>
        </div>
      </header>

      <div className="workspace-body">
        {/* 2. ToolRail */}
        <aside className="tool-rail" aria-label="Thanh công cụ">
          {TOOLS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              title={label}
              className={`tool-btn ${activeTool === id ? "active" : ""}`}
              onClick={() => setActiveTool(id)}
            >
              <Icon size={16} />
            </button>
          ))}
        </aside>

        {/* 3. LeftPanel: Layers & Components */}
        <aside className="panel panel-left">
          <div className="panel-title">Cây lớp</div>
          {Object.values(document.nodes)
            .filter((node) => node.type !== "page")
            .map((node) => (
              <div
                key={node.id}
                className={`layer-item ${selectedNodeId === node.id ? "selected" : ""}`}
                onClick={() => selectNode(node.id)}
              >
                <span>{node.name ?? node.id}</span>
                <span style={{ fontSize: 10, opacity: 0.6 }}>{node.type}</span>
              </div>
            ))}
        </aside>

        {/* 4. CanvasViewport */}
        <main className="canvas-viewport">
          {document.activeMode === "ui" ? (
            <div className="canvas-stage" style={{ transform: `scale(${zoom})` }}>
              <div>
                <div className="artboard-label">Phác thảo 01 · bạn vẽ</div>
                <div className="artboard" style={{ borderStyle: "dashed" }}>
                  <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>
                    Vùng phác thảo (GĐ 0/1: đang chọn Konva vs tldraw)
                  </p>
                </div>
              </div>
              <div>
                <div className="artboard-label">Đăng nhập · hoàn chỉnh</div>
                <div className="artboard">
                  <h3 style={{ textAlign: "center", marginBottom: 16 }}>Chào mừng trở lại</h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div className="btn" style={{ textAlign: "left", color: "var(--text-secondary)" }}>
                      ban@email.com
                    </div>
                    <div className="btn" style={{ textAlign: "left", color: "var(--text-secondary)" }}>
                      ••••••••
                    </div>
                    <button
                      className="btn btn-primary"
                      style={{ padding: "8px 12px" }}
                      onClick={() => selectNode("btn_login")}
                    >
                      Đăng nhập
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="canvas-stage" style={{ transform: `scale(${zoom})` }}>
              <div className="artboard" style={{ minHeight: 200 }}>
                <div style={{ fontWeight: 700, borderBottom: "1px solid var(--border-default)", paddingBottom: 6 }}>
                  NguoiDung
                </div>
                <div style={{ fontSize: 11, padding: "8px 0", borderBottom: "1px solid var(--border-default)" }}>
                  - id: int<br />- hoTen: string<br />- email: string
                </div>
                <div style={{ fontSize: 11, paddingTop: 8 }}>
                  + dangNhap(): bool<br />+ datPhong(): DatPhong
                </div>
              </div>
            </div>
          )}

          <div className="zoom-bar">
            <button className="btn" onClick={() => setZoom(zoom - 0.1)}>
              -
            </button>
            <span>{Math.round(zoom * 100)}%</span>
            <button className="btn" onClick={() => setZoom(zoom + 0.1)}>
              +
            </button>
          </div>
        </main>

        {/* 5. PropertiesPanel */}
        <aside className="panel panel-props">
          <div className="panel-title">Thuộc tính</div>
          {selectedNode ? (
            <>
              <div className="prop-group">
                <div style={{ fontWeight: 600, marginBottom: 6 }}>
                  {selectedNode.name ?? selectedNode.id}
                </div>
                <div className="prop-row">
                  <span>Loại</span>
                  <code>{selectedNode.type}</code>
                </div>
                {selectedNode.layout && (
                  <div className="prop-row">
                    <span>Kích thước</span>
                    <span>
                      {selectedNode.layout.w} × {selectedNode.layout.h}
                    </span>
                  </div>
                )}
              </div>

              <div className="prop-group">
                <div className="panel-title">Design Tokens</div>
                {activeTokens &&
                  Object.entries(activeTokens.colors)
                    .slice(0, 4)
                    .map(([key, val]) => (
                      <div className="prop-row" key={key}>
                        <span>{key}</span>
                        <code>{val}</code>
                      </div>
                    ))}
              </div>
            </>
          ) : (
            <p style={{ color: "var(--text-secondary)", fontSize: 12 }}>Chọn một lớp để xem thuộc tính.</p>
          )}
        </aside>

        {/* 6. AgentChatPanel */}
        <aside className="panel panel-chat">
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <span className="panel-title" style={{ marginBottom: 0 }}>
                Trợ lý thiết kế
              </span>
              <select
                value={activeAgent}
                onChange={(e) => setActiveAgent(e.target.value as AgentProviderId)}
                style={{ fontSize: 12, padding: "2px 6px", borderRadius: 6 }}
              >
                {Object.values(AGENT_REGISTRY).map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.displayName}
                  </option>
                ))}
              </select>
            </div>
            <div className="chat-badge">● Sẵn sàng kết nối MCP sidecar</div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>
              Khung chat agent dùng chung (Claude Code, Codex, Gemini CLI). Mỗi lượt sửa của agent được
              gom vào 1 giao dịch Yjs để hoàn tác bằng Ctrl+Z.
            </p>
          </div>

          <div className="chat-input-box">
            {selectedNode && (
              <div style={{ fontSize: 11, color: "var(--accent)", marginBottom: 4 }}>
                @{selectedNode.name ?? selectedNode.id}
              </div>
            )}
            <textarea rows={3} placeholder="Nhắn cho agent, hoặc gõ @ để chọn khung..." />
          </div>
        </aside>
      </div>
    </div>
  );
}
