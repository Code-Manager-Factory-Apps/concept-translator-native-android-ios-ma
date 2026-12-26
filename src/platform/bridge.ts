import { invoke } from "@tauri-apps/api/core";

export interface RuntimeInfo {
  appName: string;
  version: string;
  platform: string;
  offlineOnly: boolean;
}

const MAX_TEXT_IMPORT_BYTES = 256 * 1024;

/**
 * Returns true only when running inside a Tauri v2 WebView.
 * All native Tauri invocations MUST be guarded by this check.
 */
export function isTauriRuntime(): boolean {
  return typeof window !== "undefined" && "__TAURI_INTERNALS__" in window;
}

/**
 * Invoke a Tauri command when inside Tauri runtime, or run the browser fallback.
 */
export async function guardedInvoke<T>(
  command: string,
  args?: Record<string, unknown>,
  fallback?: () => T | Promise<T>
): Promise<T> {
  if (isTauriRuntime()) {
    try {
      return await invoke<T>(command, args);
    } catch (error) {
      if (fallback) {
        return await fallback();
      }
      throw error;
    }
  }
  if (fallback) {
    return await fallback();
  }
  throw new Error(`Tauri command "${command}" called outside Tauri runtime without fallback.`);
}

export async function getRuntimeInfo(): Promise<RuntimeInfo> {
  return guardedInvoke<RuntimeInfo>("get_runtime_info", undefined, () => ({
    appName: "Concept Translator",
    version: "0.1.0",
    platform: "web",
    offlineOnly: true
  }));
}

/**
 * Read a user-selected plain-text file (.txt / .md) with size and UTF-8 checks.
 */
export async function readPlainTextFile(file: File): Promise<string> {
  if (file.size > MAX_TEXT_IMPORT_BYTES) {
    throw new Error("File exceeds the 256 KB offline import limit.");
  }
  const buffer = await file.arrayBuffer();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  try {
    return decoder.decode(buffer);
  } catch {
    throw new Error("File must be valid UTF-8 plain text.");
  }
}

/**
 * Download a Blob in browser or WebView environments.
 */
export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Share a file via Web Share API when available, falling back to file download.
 */
export async function shareOrDownloadBlob(
  blob: Blob,
  filename: string,
  title: string,
  text?: string
): Promise<"shared" | "downloaded" | "cancelled"> {
  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    const file = new File([blob], filename, { type: blob.type || "application/octet-stream" });
    const shareData: ShareData = { title, text, files: [file] };
    if (typeof navigator.canShare !== "function" || navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        return "shared";
      } catch (err) {
        if (typeof err === "object" && err !== null && "name" in err && err.name === "AbortError") {
          return "cancelled";
        }
      }
    }
  }
  triggerBlobDownload(blob, filename);
  return "downloaded";
}

export async function copyTextToClipboard(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      return false;
    }
  }
  return false;
}
