fn main() {
    // Listing our commands here makes Tauri block any that the window has not
    // been given permission for in capabilities/main.json.
    let manifest = tauri_build::AppManifest::new().commands(&["app_info"]);
    let attributes = tauri_build::Attributes::new().app_manifest(manifest);
    tauri_build::try_build(attributes).expect("failed to prepare the Tauri build");
}
