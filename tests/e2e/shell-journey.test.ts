import { describe, expect, it } from "vitest";
import { mountAppShell } from "../../src/shell/appShell";
import type { RuntimeInfo } from "../../src/platform";

const webRuntime: RuntimeInfo = {
  appName: "Concept Translator",
  version: "0.1.0",
  platform: "web",
  offlineOnly: true
};

describe("offline app shell journey", () => {
  it("opens each primary destination and keeps one panel visible", () => {
    const root = document.createElement("div");
    const controller = mountAppShell(root, webRuntime);
    expect(controller.activeSection).toBe("explain");
    for (const id of ["simplify", "library", "buddies", "explain"] as const) {
      controller.setActiveSection(id);
      expect(controller.activeSection).toBe(id);
      expect(controller.getPanel(id).hidden).toBe(false);
      expect(root.querySelectorAll(".section-panel:not([hidden])")).toHaveLength(1);
    }
  });

  it("shows the offline scope disclosure without external service claims", () => {
    const root = document.createElement("div");
    mountAppShell(root, webRuntime);
    expect(root.textContent).toContain("Zero accounts, zero live AI calls");
    expect(root.querySelector(".offline-pill")?.getAttribute("aria-label")).toContain("Offline");
  });
});
