import { existsSync, mkdirSync, copyFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const get = (key) => args.find((arg) => arg.startsWith(`--${key}=`))?.split("=").slice(1).join("=");
const episode = get("ep") ?? "01";
const language = get("lang") ?? "en";
const image = get("image");
const output = get("out") ?? `out/ep${episode}-alt-flap.mp4`;

if (episode !== "01") {
  console.error("Only EP. 01 is implemented. Additional episodes will be added as reviewed templates.");
  process.exit(1);
}
if (language !== "en") {
  console.error("Video Factory currently supports English only. Use --lang=en.");
  process.exit(1);
}

const asset = resolve(root, "public/assets/ep01-alt-flap-base.webp");
mkdirSync(dirname(asset), { recursive: true });
if (image) {
  const source = resolve(image);
  if (!existsSync(source)) {
    console.error(`Image not found: ${source}`);
    process.exit(1);
  }
  copyFileSync(source, asset);
}
if (!existsSync(asset)) {
  console.error("Missing visual asset. Supply --image=/absolute/path/to/ep01-alt-flap-base.webp");
  process.exit(1);
}

const outPath = resolve(root, output);
mkdirSync(dirname(outPath), { recursive: true });
const cli = resolve(root, "node_modules/.bin/remotion");
const result = spawnSync(cli, [
  "render",
  "src/index.ts",
  "EP01",
  outPath,
  "--codec=h264",
  "--crf=18",
  "--fps=30",
  "--log=error"
], { cwd: root, stdio: "inherit", shell: process.platform === "win32" });

if (result.error) throw result.error;
process.exit(result.status ?? 1);
