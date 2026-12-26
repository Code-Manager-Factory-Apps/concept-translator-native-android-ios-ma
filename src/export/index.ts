import type { ConceptCard, ExplanationLevel } from "../contracts/domain";
import { guardedInvoke, isTauriRuntime, shareOrDownloadBlob, triggerBlobDownload } from "../platform/bridge";
import { cardPdfBlob } from "./pdf";

export { cardPdfBlob, generateCardPdf } from "./pdf";
export type { CardPdfOptions } from "./pdf";

export interface ExportSelection {
  card: ConceptCard;
  level: ExplanationLevel;
  analogyIndex: number;
}

export type ExportResult = "saved" | "shared" | "downloaded" | "cancelled";

function filename(card: ConceptCard): string {
  const slug = card.slug.toLowerCase().replace(/[^a-z0-9]+/gu, "-").replace(/^-|-$/gu, "");
  return `${slug || "concept-card"}.pdf`;
}

async function getPdf(selection: ExportSelection): Promise<Blob> {
  if (!isTauriRuntime()) return cardPdfBlob({ card: selection.card, level: selection.level, analogyIndex: selection.analogyIndex });
  const bytes = await guardedInvoke<number[]>("export_card_pdf", {
    card: selection.card,
    level: selection.level,
    analogyIndex: selection.analogyIndex,
  });
  const nativeBytes = new Uint8Array(bytes);
  const ownedBuffer = nativeBytes.buffer.slice(nativeBytes.byteOffset, nativeBytes.byteOffset + nativeBytes.byteLength) as ArrayBuffer;
  return new Blob([ownedBuffer], { type: "application/pdf" });
}

/** Save a PDF using the native export destination, or download it in a browser. */
export async function saveCardPdf(selection: ExportSelection): Promise<ExportResult> {
  if (!isTauriRuntime()) {
    triggerBlobDownload(cardPdfBlob({ card: selection.card, level: selection.level, analogyIndex: selection.analogyIndex }), filename(selection.card));
    return "downloaded";
  }
  await guardedInvoke<string>("save_card_pdf", {
    card: selection.card,
    level: selection.level,
    analogyIndex: selection.analogyIndex,
    filename: filename(selection.card),
  });
  return "saved";
}

/** Share a PDF through Web Share where available; save/download if unsupported. */
export async function shareCardPdf(selection: ExportSelection): Promise<ExportResult> {
  const name = filename(selection.card);
  const blob = await getPdf(selection);
  if (isTauriRuntime()) {
    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      const file = new File([blob], name, { type: "application/pdf" });
      const data: ShareData = {
        title: selection.card.title,
        text: `${selection.card.oneBreath}\nKey takeaway: ${selection.card.keyTakeaway}`,
        files: [file],
      };
      if (typeof navigator.canShare !== "function" || navigator.canShare(data)) {
        try {
          await navigator.share(data);
          return "shared";
        } catch (error) {
          if (typeof error === "object" && error !== null && "name" in error && error.name === "AbortError") return "cancelled";
        }
      }
    }
    return saveCardPdf(selection);
  }
  try {
    const result = await shareOrDownloadBlob(blob, name, selection.card.title,
      `${selection.card.oneBreath}\nKey takeaway: ${selection.card.keyTakeaway}`);
    return result;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") return "cancelled";
    throw error;
  }
}
