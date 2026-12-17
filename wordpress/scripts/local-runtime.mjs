import { fileURLToPath } from "node:url";

export const wordpressRoot = fileURLToPath(new URL("../", import.meta.url));
export const workspaceRoot = fileURLToPath(new URL("../../", import.meta.url));

// Old import and backup scripts must never run against the shared installation.
function retired() {
  throw new Error("This tool requires the retired local backend. Configure the storefront using docs/katukina/LOCAL-SETUP.md.");
}
export { retired as discoverRuntime, retired as runCompose, retired as runWp, retired as runtimeEnvironment };
