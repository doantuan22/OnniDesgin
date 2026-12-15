export type AgentProviderId = "claude-code" | "codex" | "gemini-cli";

export type AgentPermissionMode = "read-only" | "edit";

export interface AgentCliConfig {
  id: AgentProviderId;
  displayName: string;
  command: string;
  defaultArgs: string[];
  mcpServerName: string;
  supportsVision: boolean;
}

export interface AgentAdapter {
  readonly config: AgentCliConfig;
  buildSpawnArgs(options: {
    prompt: string;
    mcpServerEntry: string;
    projectDir: string;
    mode: AgentPermissionMode;
  }): { command: string; args: string[]; env?: Record<string, string> };
}

export const AGENT_REGISTRY: Record<AgentProviderId, AgentCliConfig> = {
  "claude-code": {
    id: "claude-code",
    displayName: "Claude Code",
    command: "claude",
    defaultArgs: ["--output-format", "stream-json"],
    mcpServerName: "onnidesign",
    supportsVision: true,
  },
  codex: {
    id: "codex",
    displayName: "Codex",
    command: "codex",
    defaultArgs: [],
    mcpServerName: "onnidesign",
    supportsVision: true,
  },
  "gemini-cli": {
    id: "gemini-cli",
    displayName: "Gemini CLI",
    command: "gemini",
    defaultArgs: [],
    mcpServerName: "onnidesign",
    supportsVision: true,
  },
};

export function createMcpConfigPayload(mcpServerEntry: string, projectDir: string) {
  return {
    mcpServers: {
      onnidesign: {
        command: "node",
        args: [mcpServerEntry],
        env: {
          ONNIDESIGN_PROJECT_DIR: projectDir,
        },
      },
    },
  };
}
