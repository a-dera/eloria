// Eloria website: detects the visitor's system, points every download at the files of the
// latest GitHub release, and remembers the language chosen with the English/Français link.
// Without JavaScript or the GitHub API, the download links open the releases page.
{
  const REPO = "a-dera/eloria";
  const fr = document.documentElement.lang === "fr";
  const T = fr
    ? { for: "pour ", version: "Version ", you: "Votre système" }
    : { for: "for ", version: "Version ", you: "Your system" };

  const NAMES = {
    "win-x64": "Windows",
    "win-arm64": "Windows ARM",
    "mac-arm64": "Mac",
    "mac-x64": "Mac Intel",
    "linux-appimage": "Linux",
  };

  // File names produced by the release workflow (Tauri bundler).
  const PATTERNS = {
    "win-x64": /_x64-setup\.exe$/i,
    "win-arm64": /_arm64-setup\.exe$/i,
    "mac-arm64": /_aarch64\.dmg$/i,
    "mac-x64": /_x64\.dmg$/i,
    "linux-appimage": /_amd64\.AppImage$/i,
    "linux-deb": /_amd64\.deb$/i,
    "linux-rpm": /\.x86_64\.rpm$/i,
  };

  async function detect() {
    const ua = navigator.userAgent;
    if (/Android|iPhone|iPad|iPod/i.test(ua)) return null;
    let arch = "";
    try { arch = (await navigator.userAgentData?.getHighEntropyValues(["architecture"]))?.architecture || ""; } catch {}
    if (/Windows/i.test(ua)) return arch === "arm" || /ARM64|aarch64/i.test(ua) ? "win-arm64" : "win-x64";
    if (/Macintosh|Mac OS X/i.test(ua)) {
      if (arch === "arm") return "mac-arm64";
      if (arch === "x86") return "mac-x64";
      // Safari and Firefox do not give the architecture: the GPU name tells Apple chips apart.
      try {
        const gl = document.createElement("canvas").getContext("webgl");
        const ext = gl?.getExtension("WEBGL_debug_renderer_info");
        const gpu = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : "";
        if (/Intel|AMD|Radeon/i.test(gpu)) return "mac-x64";
      } catch {}
      return "mac-arm64";
    }
    if (/Linux|X11|CrOS/i.test(ua)) return "linux-appimage";
    return null;
  }

  async function release() {
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: "application/vnd.github+json" } });
      return res.ok ? await res.json() : null;
    } catch {
      return null;
    }
  }

  document.getElementById("lang")?.addEventListener("click", () => {
    try { localStorage.setItem("eloria-lang", fr ? "en" : "fr"); } catch {}
  });

  Promise.all([detect(), release()]).then(([mine, rel]) => {
    const urls = {};
    for (const [key, re] of Object.entries(PATTERNS)) {
      const asset = rel?.assets?.find((a) => re.test(a.name));
      if (asset) urls[key] = asset.browser_download_url;
    }
    for (const a of document.querySelectorAll("[data-asset]")) {
      if (urls[a.dataset.asset]) a.href = urls[a.dataset.asset];
    }

    const version = (rel?.tag_name || "").replace(/^v/, "");
    if (version) for (const el of document.querySelectorAll(".ver")) el.textContent = T.version + version + (el.tagName === "SMALL" ? "" : " · ");

    if (!mine) return;
    const row = document.querySelector(`.file[data-asset="${mine}"]`);
    if (row) {
      row.classList.add("mine");
      const you = document.createElement("span");
      you.className = "you";
      you.textContent = T.you;
      row.querySelector("em").before(you);
    }
    // The main button downloads the right file directly when the release has it.
    const cta = document.getElementById("cta");
    cta.querySelector(".os").textContent = T.for + NAMES[mine];
    if (urls[mine]) cta.href = urls[mine];
  });
}
