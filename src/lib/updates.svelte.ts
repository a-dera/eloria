// Updates: looks for a new version (latest.json of the latest GitHub release, see the updater
// endpoint in tauri.conf.json), then downloads it, checks its signature against the public key
// built into the app, installs it and restarts Eloria.
// In the browser (mock backend) nothing is fetched: localStorage "eloria:mock-update" set to a
// version number simulates an available update, for the interface tests.
import { isTauri } from "./api";

type Status = "idle" | "checking" | "none" | "available" | "downloading" | "installing" | "error";

type DownloadEvent =
  | { event: "Started"; data: { contentLength?: number } }
  | { event: "Progress"; data: { chunkLength: number } }
  | { event: "Finished" };

interface PendingUpdate {
  version: string;
  body?: string;
  downloadAndInstall(onEvent?: (e: DownloadEvent) => void): Promise<void>;
}

class Updates {
  status = $state<Status>("idle");
  /** Version offered by the latest release. */
  version = $state("");
  notes = $state("");
  /** Download progress, 0 to 1; -1 while the size is unknown. */
  progress = $state(-1);
  error = $state("");
  /** Which step failed when status is "error": the check or the download and install. */
  failedStep = $state<"check" | "install">("check");
  private pending: PendingUpdate | null = null;

  /** True when a newer version is available. Errors (offline, no release yet) only set `error`. */
  async check(): Promise<boolean> {
    if (this.status === "checking" || this.status === "downloading" || this.status === "installing") return false;
    this.status = "checking";
    this.error = "";
    try {
      if (!isTauri) {
        await new Promise((r) => setTimeout(r, 250));
        const v = localStorage.getItem("eloria:mock-update");
        this.pending = v ? { version: v, body: "", downloadAndInstall: async () => {} } : null;
      } else {
        const { check } = await import("@tauri-apps/plugin-updater");
        this.pending = (await check()) as PendingUpdate | null;
      }
      if (!this.pending) {
        this.status = "none";
        return false;
      }
      this.version = this.pending.version;
      this.notes = this.pending.body ?? "";
      this.status = "available";
      return true;
    } catch (e) {
      this.status = "error";
      this.failedStep = "check";
      this.error = String(e);
      return false;
    }
  }

  /** Downloads and installs the pending update, then restarts. `beforeInstall` saves open work. */
  async install(beforeInstall: () => Promise<void>) {
    if (this.status !== "available" || !this.pending) return;
    this.status = "downloading";
    this.progress = -1;
    try {
      await beforeInstall();
      let total = 0;
      let received = 0;
      await this.pending.downloadAndInstall((e) => {
        if (e.event === "Started") total = e.data.contentLength ?? 0;
        else if (e.event === "Progress") {
          received += e.data.chunkLength;
          this.progress = total ? Math.min(1, received / total) : -1;
        } else this.status = "installing";
      });
      this.status = "installing";
      // On Windows the installer closes Eloria itself; elsewhere, restart into the new version.
      if (isTauri) {
        const { relaunch } = await import("@tauri-apps/plugin-process");
        await relaunch();
      }
    } catch (e) {
      // A bad signature or a broken download ends here: nothing was installed.
      this.status = "error";
      this.failedStep = "install";
      this.error = String(e);
    }
  }
}

export const updates = new Updates();
