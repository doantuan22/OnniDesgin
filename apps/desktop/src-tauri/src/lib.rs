pub mod commands;
pub mod db;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::project::inspect_project_dir,
            commands::agent::list_supported_agents,
        ])
        .run(tauri::generate_context!())
        .expect("error while running OnniDesign Tauri application");
}
