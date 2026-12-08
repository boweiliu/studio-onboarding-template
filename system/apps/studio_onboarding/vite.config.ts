import { fileURLToPath, URL } from "node:url";
import { voiceRuntimeAssets } from "../../system/libs/workspace_voice/src/runtimeAssets";

export default {
  root: fileURLToPath(new URL(".", import.meta.url)),
  plugins: [voiceRuntimeAssets()],
  worker: { format: "es" },
};
