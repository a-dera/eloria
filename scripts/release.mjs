// Prepares a release in release/<version>/: the installers of every target built on this
// machine (target/release and target/<triple>/release), plus any folder given with --add
// (Linux installers built in Docker, macOS archives from Codemagic…), their update signatures,
// SHA256SUMS.txt, NOTES.md (from CHANGELOG.md) and latest.json for the updater.
// Usage: npm run release                          (builds for this machine, then gathers)
//        npm run release -- --skip-build          (gathers what is already built)
//        npm run release -- --skip-build --add <folder> [--add <folder>…]
import { execSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { changelogNotes, latestJson } from "./latest-json.mjs";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const version = pkg.version;
const target = path.resolve(root, process.env.CARGO_TARGET_DIR || "target");
const args = process.argv.slice(2);
const extra = args.flatMap((a, i) => (a === "--add" ? [path.resolve(args[i + 1])] : []));

if (!args.includes("--skip-build")) {
  console.log(`Building Eloria ${version}…`);
  execSync("npm run bundle", { cwd: root, stdio: "inherit" });
}

const notes = changelogNotes(root, version);
if (!notes) {
  console.error(`CHANGELOG.md has no "## ${version}" section.`);
  process.exit(1);
}

// Installers and update archives, each with its .sig when the build was signed.
const KINDS = [".exe", ".msi", ".deb", ".rpm", ".AppImage", ".dmg", ".app.tar.gz"];
const bundles = [path.join(target, "release", "bundle")];
for (const d of fs.existsSync(target) ? fs.readdirSync(target) : []) {
  const b = path.join(target, d, "release", "bundle");
  if (d.includes("-") && fs.existsSync(b)) bundles.push(b);
}
const found = [];
const walk = (d) => {
  if (!fs.existsSync(d)) return;
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const f = path.join(d, e.name);
    if (e.isDirectory()) walk(f);
    else if (KINDS.some((k) => e.name.endsWith(k)) && e.name.includes(version)) found.push(f);
  }
};
for (const d of [...bundles, ...extra]) walk(d);
if (!found.length) {
  console.error(`No ${version} installer found. Run "npm run bundle" first.`);
  process.exit(1);
}

const out = path.join(root, "release", version);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
const sums = [];
for (const f of found) {
  const name = path.basename(f);
  fs.copyFileSync(f, path.join(out, name));
  if (fs.existsSync(`${f}.sig`)) fs.copyFileSync(`${f}.sig`, path.join(out, `${name}.sig`));
  sums.push(`${createHash("sha256").update(fs.readFileSync(f)).digest("hex")}  ${name}`);
  console.log(`${name}  ${(fs.statSync(f).size / 1048576).toFixed(1)} MB${fs.existsSync(`${f}.sig`) ? "  signed" : ""}`);
}
fs.writeFileSync(path.join(out, "SHA256SUMS.txt"), sums.join("\n") + "\n");
fs.writeFileSync(path.join(out, "NOTES.md"), notes + "\n");
fs.copyFileSync(path.join(root, "LICENSE"), path.join(out, "LICENSE.txt"));

const latest = latestJson(out, version, notes);
fs.writeFileSync(path.join(out, "latest.json"), JSON.stringify(latest, null, 2) + "\n");
const platforms = Object.keys(latest.platforms);
console.log(`\nlatest.json: ${platforms.length ? platforms.join(", ") : "no signed update (no .sig file)"}`);
console.log(`Version ${version} ready in ${out}`);
