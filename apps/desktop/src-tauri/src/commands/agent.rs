use serde::Serialize;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct AgentDescriptor {
    pub id: &'static str,
    pub display_name: &'static str,
    pub cli_command: &'static str,
}

/// Returns the list of commercial agent CLIs supported by OnniDesign.
/// Phase 1 will add subprocess lifecycle management & MCP config injection.
#[tauri::command]
pub fn list_supported_agents() -> Vec<AgentDescriptor> {
    vec![
        AgentDescriptor {
            id: "claude-code",
            display_name: "Claude Code",
            cli_command: "claude",
        },
        AgentDescriptor {
            id: "codex",
            display_name: "Codex",
            cli_command: "codex",
        },
        AgentDescriptor {
            id: "gemini-cli",
            display_name: "Gemini CLI",
            cli_command: "gemini",
        },
    ]
}
