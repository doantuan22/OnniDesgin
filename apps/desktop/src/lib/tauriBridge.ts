import { invoke } from "@tauri-apps/api/core";

export interface ProjectSummary {
  projectDir: string;
  hasDesignJson: boolean;
}

export async function inspectProjectDir(projectDir: string): Promise<ProjectSummary> {
  return invoke<ProjectSummary>("inspect_project_dir", { projectDir });
}
