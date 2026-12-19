// Laxer's Library as a Windows program (build 973). A window onto the Library's own pages, kept inside the program,
// through the same engine as Microsoft Edge. The script below runs in every page before the Library's own:
// links to other sites open in the reader's browser, and the Library asks the website, once a day, whether a newer build is out.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

const SHELL: &str = include_str!("shell.js");

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            tauri::WebviewWindowBuilder::new(app, "main", tauri::WebviewUrl::App("index.html".into()))
                .title("Laxer\u{2019}s Library of Fantastical Names")
                .inner_size(1280.0, 820.0)
                .min_inner_size(380.0, 520.0)
                .maximized(true)
                .initialization_script(SHELL)
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("the Library could not open");
}
