use serde::Serialize;

mod pdf;

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RuntimeInfo {
    pub app_name: &'static str,
    pub version: &'static str,
    pub platform: &'static str,
    pub offline_only: bool,
}

#[tauri::command]
fn get_runtime_info() -> RuntimeInfo {
    RuntimeInfo {
        app_name: "Concept Translator",
        version: env!("CARGO_PKG_VERSION"),
        platform: std::env::consts::OS,
        offline_only: true,
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![get_runtime_info, pdf::export_card_pdf, pdf::save_card_pdf])
        .run(tauri::generate_context!())
        .expect("error while running Concept Translator");
}
