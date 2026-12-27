mod app_info;

/// Starts the app and blocks until its window is closed.
///
/// # Panics
///
/// Panics if the window cannot be created, because nothing useful can run
/// without it.
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![app_info::app_info])
        .run(tauri::generate_context!())
        .expect("failed to start the app window");
}
