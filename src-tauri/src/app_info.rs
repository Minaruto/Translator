use serde::Serialize;

#[derive(Debug, PartialEq, Eq, Serialize)]
pub struct AppInfo {
    name: &'static str,
    version: &'static str,
}

/// Tells the window which build it is running in.
#[tauri::command]
pub fn app_info() -> AppInfo {
    AppInfo {
        name: "Translator",
        version: env!("CARGO_PKG_VERSION"),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn version_matches_package_json() {
        let package: serde_json::Value =
            serde_json::from_str(include_str!("../../package.json")).expect("valid JSON");

        assert_eq!(package["version"], app_info().version);
    }
}
