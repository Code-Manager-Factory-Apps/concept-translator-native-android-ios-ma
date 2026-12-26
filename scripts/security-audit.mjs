import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["src", "src-tauri/src"];
const files = [];
function walk(path) {
  for (const entry of readdirSync(path)) {
    const full = join(path, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (/\.(ts|tsx|js|rs)$/.test(full)) files.push(full);
  }
}
roots.forEach(walk);
const source = files.map((file) => `${file}\n${readFileSync(file, "utf8")}`).join("\n");
const checks = [
  ["no innerHTML assignment", !/\.innerHTML\s*=/.test(source)],
  ["no eval call", !/\beval\s*\(/.test(source)],
  ["no embedded credential assignment", !/(?:api[_-]?key|password|secret)\s*[:=]\s*["'][^"']{8,}["']/i.test(source)],
  ["Tauri runtime guarded", /typeof window !== "undefined" && "__TAURI_INTERNALS__" in window/.test(readFileSync("src/platform/bridge.ts", "utf8"))],
  ["strict CSP present", (() => {
    const policy = readFileSync("index.html", "utf8") + readFileSync("src-tauri/tauri.conf.json", "utf8");
    return /script-src.*(?:'self'|"'self'")/.test(policy) && /object-src.*none/.test(policy) && /frame-ancestors.*none/.test(policy);
  })()]
];
for (const [label, passed] of checks) console.log(`${passed ? "PASS" : "FAIL"} ${label}`);
if (checks.some(([, passed]) => !passed)) process.exitCode = 1;
