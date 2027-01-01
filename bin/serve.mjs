// `mise run start` / `mise run dev`: listens on this computer only, which is what makes skipping the login safe.
// 改动（本地补丁）：原版用 `npx next ...`，此处直接调用 node_modules 里的 next，避免任何 npx 调用。
import { spawn } from "node:child_process";
import path from "node:path";

const mode = process.argv[2] === "dev" ? "dev" : "start";
const nextBin = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
const port = process.env.BAYESTRACK_PORT || "4321";
const host = process.env.BAYESTRACK_HOST || "127.0.0.1";
spawn(process.execPath, [nextBin, mode, "-H", host, "-p", port], {
  stdio: "inherit",
  env: { ...process.env, BAYESTRACK_LOCAL: "1" },
}).on("exit", (code) => process.exit(code ?? 0));
