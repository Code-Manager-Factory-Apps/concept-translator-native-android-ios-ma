import { describe, expect, it } from "vitest";
import { getRuntimeInfo, isTauriRuntime } from "../src/platform";
import { mountAppShell } from "../src/shell";
import { el, setChildren } from "../src/ui/dom";

describe("Platform bridge & App shell", () => {
  it("detects non-Tauri browser runtime and returns safe fallback info", async () => {
    expect(isTauriRuntime()).toBe(false);
    const info = await getRuntimeInfo();
    expect(info.appName).toBe("Concept Translator");
    expect(info.platform).toBe("web");
    expect(info.offlineOnly).toBe(true);
  });

  it("escapes text safely in zero-innerHTML DOM helpers", () => {
    const container = document.createElement("div");
    const node = el("p", { text: "<script>alert(1)</script>" });
    setChildren(container, node);
    expect(container.querySelector("script")).toBeNull();
    expect(node.textContent).toBe("<script>alert(1)</script>");
  });

  it("mounts 4-section shell and navigates via click and keyboard", () => {
    const root = document.createElement("div");
    document.body.appendChild(root);

    const shell = mountAppShell(root, {
      appName: "Concept Translator",
      version: "0.1.0",
      platform: "web",
      offlineOnly: true
    });

    const navButtons = Array.from(root.querySelectorAll<HTMLButtonElement>(".nav-button"));
    expect(navButtons.map((b) => b.textContent)).toEqual([
      "Explain",
      "Simplify",
      "Library",
      "Buddies"
    ]);
    expect(shell.activeSection).toBe("explain");
    expect(shell.getPanel("explain").hasAttribute("hidden")).toBe(false);
    expect(shell.getPanel("simplify").hasAttribute("hidden")).toBe(true);

    // Click Simplify
    navButtons[1].click();
    expect(shell.activeSection).toBe("simplify");
    expect(shell.getPanel("simplify").hasAttribute("hidden")).toBe(false);
    expect(navButtons[1].getAttribute("aria-current")).toBe("page");

    // Keyboard ArrowRight -> Library
    navButtons[1].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    expect(shell.activeSection).toBe("library");
    expect(shell.getPanel("library").hasAttribute("hidden")).toBe(false);

    // Open and close Honest Offline Limits modal
    const openBtn = root.querySelector<HTMLButtonElement>(".disclosure-banner .btn-secondary");
    expect(openBtn).not.toBeNull();
    openBtn?.click();

    const modal = root.querySelector<HTMLElement>(".modal-backdrop");
    expect(modal?.hasAttribute("hidden")).toBe(false);

    modal?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    expect(modal?.hasAttribute("hidden")).toBe(true);

    root.remove();
  });
});
