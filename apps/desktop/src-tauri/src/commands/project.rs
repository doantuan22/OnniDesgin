use serde::Serialize;
use std::path::Path;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ProjectSummary {
    pub project_dir: String,
    pub has_design_json: bool,
}

#[tauri::command]
pub fn inspect_project_dir(project_dir: String) -> ProjectSummary {
    let design_path = Path::new(&project_dir).join("design.json");
    ProjectSummary {
        project_dir,
        has_design_json: design_path.exists(),
    }
}
