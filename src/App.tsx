import { useEffect, useState } from "react";
import { getAppInfo, type AppInfo } from "./appInfo";

type State =
  | { status: "loading" }
  | { status: "ready"; info: AppInfo }
  | { status: "failed" };

export function App() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    getAppInfo()
      .then((info) => {
        setState({ status: "ready", info });
      })
      .catch(() => {
        setState({ status: "failed" });
      });
  }, []);

  return (
    <main>
      <h1>Translator</h1>
      <p>Live captions are not built yet.</p>
      <footer>
        {state.status === "loading" && "Starting…"}
        {state.status === "ready" && `Version ${state.info.version}`}
        {state.status === "failed" &&
          "The app could not start properly. Please restart it."}
      </footer>
    </main>
  );
}
