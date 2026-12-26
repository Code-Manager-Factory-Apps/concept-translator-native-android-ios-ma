import "./styles/tokens.css";
import "./styles/shell.css";

import { getRuntimeInfo } from "./platform";
import { mountAppShell } from "./shell";

async function bootstrap(): Promise<void> {
  const root = document.getElementById("app");
  if (!root) {
    throw new Error("Missing #app root element");
  }

  const runtimeInfo = await getRuntimeInfo();
  mountAppShell(root, runtimeInfo);
}

void bootstrap();
