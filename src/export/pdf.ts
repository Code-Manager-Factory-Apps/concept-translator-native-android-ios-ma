import type { ConceptCard, ExplanationLevel } from "../contracts/domain";

export interface CardPdfOptions {
  card: ConceptCard;
  level: ExplanationLevel;
  analogyIndex?: number;
}

const LEFT = 48;
const RIGHT = 564;

function winAnsiCode(char: string): number {
  const cp = char.codePointAt(0) ?? 63;
  if (cp >= 0x20 && cp <= 0x7e) return cp;
  if (cp >= 0xa0 && cp <= 0xff) return cp;
  const punctuation: Record<number, number> = {
    0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85,
    0x2020: 0x86, 0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a,
    0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e, 0x2018: 0x91, 0x2019: 0x92,
    0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
    0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c,
    0x017e: 0x9e, 0x0178: 0x9f,
  };
  return punctuation[cp] ?? 0x3f;
}

function pdfText(value: string): string {
  return `<${Array.from(value, (char) => winAnsiCode(char).toString(16).padStart(2, "0")).join("").toUpperCase()}>`;
}

function estimateWidth(text: string, size: number): number {
  let units = 0;
  for (const char of text) units += " il.,'!|:;".includes(char) ? 0.25 : "MW@%".includes(char) ? 0.85 : 0.52;
  return units * size;
}

function wrap(text: string, maxWidth: number, size: number): string[] {
  const words = text.trim().split(/\s+/u).filter(Boolean);
  if (!words.length) return [];
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && estimateWidth(candidate, size) > maxWidth) {
      lines.push(line);
      line = word;
    } else line = candidate;
  }
  if (line) lines.push(line);
  return lines;
}

function safe(value: string): string {
  return value.replace(/[\u0000-\u001f\u007f]/gu, " ").replace(/\s+/gu, " ").trim();
}

function makeContent(card: ConceptCard, level: ExplanationLevel, analogyIndex: number): string {
  const analogy = card.analogies[analogyIndex] ?? card.analogies[0];
  const blocks = [
    { label: "IN ONE BREATH", text: card.oneBreath, size: 15, leading: 20, color: "0.10 0.19 0.29" },
    { label: `${level.toUpperCase()} EXPLANATION`, text: card.levels[level], size: 11, leading: 15, color: "0.18 0.22 0.27" },
    { label: `ANALOGY · ${analogy?.title ?? "A useful comparison"}`, text: analogy ? `${analogy.story} ${analogy.everydayObject}` : "", size: 10, leading: 14, color: "0.12 0.32 0.39" },
    { label: "KEY TAKEAWAY", text: card.keyTakeaway, size: 11, leading: 15, color: "0.18 0.22 0.27" },
    { label: "WHY IT MATTERS", text: card.whyItMatters, size: 10, leading: 14, color: "0.18 0.22 0.27" },
  ];
  const content: string[] = [];
  const textWidth = RIGHT - LEFT;
  let y = 665;
  const titleSize = card.title.length > 38 ? 23 : 29;
  content.push(`0.08 0.16 0.25 rg BT /F2 ${titleSize} Tf ${LEFT} ${y} Td ${pdfText(safe(card.title))} Tj ET`);
  y -= 35;
  const badgeWidth = Math.max(58, card.domain.length * 6 + 18);
  content.push(`0.88 0.94 0.94 rg ${LEFT} ${y - 6} ${badgeWidth} 18 re f`);
  content.push(`0.09 0.39 0.47 rg BT /F2 9 Tf ${LEFT + 8} ${y} Td ${pdfText(safe(card.domain.toUpperCase()))} Tj ET`);
  y -= 27;
  for (const block of blocks) {
    const body = safe(block.text);
    const lines = wrap(body, textWidth, block.size);
    const available = y - 78;
    const maxLines = Math.max(1, Math.floor((available - 20) / block.leading));
    const shown = lines.slice(0, maxLines);
    content.push(`0.09 0.39 0.47 rg BT /F2 8 Tf ${LEFT} ${y} Td ${pdfText(block.label)} Tj ET`);
    y -= 15;
    for (const line of shown) {
      content.push(`${block.color} rg BT /F1 ${block.size} Tf ${LEFT} ${y} Td ${pdfText(line)} Tj ET`);
      y -= block.leading;
    }
    y -= 12;
  }
  content.push(`0.78 0.83 0.85 RG 0.7 w ${LEFT} 57 m ${RIGHT} 57 l S`);
  content.push(`0.38 0.43 0.47 rg BT /F1 8 Tf ${LEFT} 40 Td ${pdfText("Concept Translator · Works offline · Built-in library explanation")} Tj ET`);
  return content.join("\n") + "\n";
}

/** Generate a deterministic, selectable-text, single-page PDF 1.4 card. */
export function generateCardPdf({ card, level, analogyIndex = 0 }: CardPdfOptions): Uint8Array {
  if (!card || !(level in card.levels)) throw new Error("A card and valid explanation level are required.");
  const stream = makeContent(card, level, Math.max(0, analogyIndex));
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    `<< /Length ${new TextEncoder().encode(stream).length} >>\nstream\n${stream}endstream`,
  ];
  let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
  const offsets = [0];
  for (let i = 0; i < objects.length; i += 1) {
    offsets.push(new TextEncoder().encode(pdf).length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = new TextEncoder().encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${offset.toString().padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return new TextEncoder().encode(pdf);
}

export function cardPdfBlob(options: CardPdfOptions): Blob {
  const bytes = generateCardPdf(options);
  const ownedBuffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  return new Blob([ownedBuffer], { type: "application/pdf" });
}
