// Writes latest.json, the file the updater reads (endpoint in src-tauri/tauri.conf.json):
// for each platform, the download address of the update and its signature (.sig file made by
// `tauri build` when the signing key is set, see scripts/bundle.mjs).
//
// As a module: latestJson(dir, version, notes) returns the object (dir holds the files of the release).
// As a command: node scripts/latest-json.mjs <dir> <version>   (notes from CHANGELOG.md)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO = "a-dera/eloria";

// File name ending -> updater platform keys. Windows and macOS installers carry their own
// bundle type, so the "-nsis" / "-msi" / "-app" keys pick the right file; the plain key is the
// fallback. macOS archives must be renamed Eloria_<version>_<arch>.app.tar.gz (Tauri names
// both Eloria.app.tar.gz).
const PLATFORMS = [
  [/_x64-setup\.exe$/, ["windows-x86_64-nsis", "windows-x86_64"]],
  [/_arm64-setup\.exe$/, ["windows-aarch64-nsis", "windows-aarch64"]],
  [/_x64_en-US\.msi$/, ["windows-x86_64-msi"]],
  [/_arm64_en-US\.msi$/, ["windows-aarch64-msi"]],
  [/_aarch64\.app\.tar\.gz$/, ["darwin-aarch64-app", "darwin-aarch64"]],
  [/_x64\.app\.tar\.gz$/, ["darwin-x86_64-app", "darwin-x86_64"]],
  [/_amd64\.AppImage$/, ["linux-x86_64-appimage", "linux-x86_64"]],
];

export function latestJson(dir, version, notes = "") {
  const platforms = {};
  for (const name of fs.readdirSync(dir).sort()) {
    const keys = PLATFORMS.find(([re]) => re.test(name))?.[1];
    const sig = path.join(dir, `${name}.sig`);
    if (!keys || !fs.existsSync(sig)) continue;
    const entry = {
      signature: fs.readFileSync(sig, "utf8").trim(),
      url: `https://github.com/${REPO}/releases/download/v${version}/${encodeURIComponent(name)}`,
    };
    for (const k of keys) platforms[k] = entry;
  }
  return { version, notes, pub_date: new Date().toISOString(), platforms };
}

/** The CHANGELOG.md section of a version, without its title. */
export function changelogNotes(root, version) {
  const log = fs.readFileSync(path.join(root, "CHANGELOG.md"), "utf8");
  const start = log.indexOf(`## ${version}`);
  if (start < 0) return "";
  const next = log.indexOf("\n## ", start + 4);
  return log.slice(start, next < 0 ? undefined : next).split("\n").slice(1).join("\n").trim();
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [dir, version] = process.argv.slice(2);
  if (!dir || !version) {
    console.error("Usage: node scripts/latest-json.mjs <dir> <version>");
    process.exit(2);
  }
  const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const json = latestJson(dir, version, changelogNotes(root, version));
  fs.writeFileSync(path.join(dir, "latest.json"), JSON.stringify(json, null, 2) + "\n");
  console.log(`latest.json: ${Object.keys(json.platforms).join(", ") || "no signed update (no .sig file)"}`);
}
