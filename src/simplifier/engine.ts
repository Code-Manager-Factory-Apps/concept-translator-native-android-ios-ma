export type SimplifyLevel = 1 | 2 | 3;

export interface TermRule {
  term: string;
  plain: [string, string, string];
}

export interface ReadabilityReport {
  fleschReadingEase: number;
  gradeLevel: number;
  ageLabel: string;
  averageSentenceLength: number;
  hardWordCount: number;
  label: "Easy" | "Moderate" | "Dense";
}

export interface ReplacedTerm {
  term: string;
  plainMeaning: string;
  startIndex: number;
  endIndex: number;
}

export interface SimplificationResult {
  originalText: string;
  simplifiedText: string;
  before: ReadabilityReport;
  after: ReadabilityReport;
  replacements: ReplacedTerm[];
}

export const MAX_INPUT_BYTES = 256 * 1024;

export const GLOSSARY: TermRule[] = [
  { term: "notwithstanding", plain: ["even if", "despite that", "despite"] },
  { term: "indemnify", plain: ["pay for harm or loss", "cover the other person's losses", "compensate for losses"] },
  { term: "hereinafter", plain: ["from now on", "later called", "later referred to as"] },
  { term: "liability", plain: ["legal responsibility", "responsibility for harm or debt", "legal responsibility for loss or debt"] },
  { term: "jurisdiction", plain: ["legal area", "place where a court has power", "area where a court has authority"] },
  { term: "whereas", plain: ["because", "given that", "considering that"] },
  { term: "pursuant to", plain: ["under", "as required by", "in accordance with"] },
  { term: "voidable", plain: ["able to be canceled", "something one side can cancel", "capable of being canceled by a party"] },
  { term: "consideration", plain: ["something each side gives", "value exchanged in a deal", "value exchanged to make a contract binding"] },
  { term: "quantum", plain: ["tiny", "very small", "at the scale of atoms and particles"] },
  { term: "superposition", plain: ["being in more than one possible state", "having several possible states at once", "a combination of possible quantum states"] },
  { term: "entanglement", plain: ["linked behavior", "a link between particles", "a connection where measuring one particle relates to another"] },
  { term: "wave function", plain: ["a map of possible outcomes", "a math description of possible states", "a mathematical description used to predict quantum outcomes"] },
  { term: "decoherence", plain: ["loss of a delicate quantum link", "when the surroundings disrupt quantum behavior", "loss of quantum effects through interaction with surroundings"] },
  { term: "inertia", plain: ["resistance to a change in motion", "a tendency to keep moving the same way", "an object's resistance to changes in its motion"] },
  { term: "equilibrium", plain: ["a balance", "a state where things balance out", "a state where opposing changes balance"] },
  { term: "opportunity cost", plain: ["what you give up", "the best thing you miss by choosing", "the value of the next best option you give up"] },
  { term: "inflation", plain: ["rising prices", "a general rise in prices over time", "a broad increase in prices that reduces money's buying power"] },
  { term: "marginal", plain: ["one more", "the effect of one extra unit", "the change caused by one additional unit"] },
  { term: "scarcity", plain: ["not enough to meet every want", "limited supply compared with wants", "limited resources compared with people's wants"] },
  { term: "gross domestic product", plain: ["the value of goods and services made", "the value of what a country produces", "the total market value of final goods and services produced in a country"] },
  { term: "photosynthesis", plain: ["how plants use light to make food", "the process plants use to turn light into stored food", "the process plants use to convert light, water, and carbon dioxide into sugars"] },
  { term: "homeostasis", plain: ["keeping the body steady", "how the body keeps its inside conditions stable", "the regulation of stable internal conditions in an organism"] },
  { term: "mitochondria", plain: ["parts of cells that release usable energy", "cell structures that help release energy from food", "cell structures that convert energy from nutrients into a usable form"] },
  { term: "pathogen", plain: ["a germ that can cause disease", "a germ that can make an organism sick", "a disease-causing organism or agent"] },
  { term: "allele", plain: ["a version of a gene", "one possible form of a gene", "one of the alternative forms of a gene"] },
  { term: "osmosis", plain: ["water moving through a thin barrier", "water moving across a membrane toward more dissolved material", "movement of water through a membrane toward a higher solute concentration"] },
  { term: "biodiversity", plain: ["the variety of life", "the range of different living things", "the variety of genes, species, and ecosystems"] },
  { term: "causation", plain: ["one thing making another happen", "a cause-and-effect link", "a relationship where one event produces another"] },
  { term: "correlation", plain: ["two things changing together", "a pattern where two things vary together", "a statistical relationship between variables"] },
  { term: "statistically significant", plain: ["unlikely to be random", "unlikely to be explained by chance alone", "unlikely to arise from chance under the chosen statistical test"] },
  { term: "methodology", plain: ["the steps used", "the methods used to do the work", "the system of methods used in a study"] },
  { term: "parameter", plain: ["a value that sets a limit", "a setting or value used in a model", "a value that defines a condition in a model or process"] },
  { term: "utilize", plain: ["use", "make use of", "use"] },
  { term: "demonstrate", plain: ["show", "show clearly", "show or establish"] },
  { term: "facilitate", plain: ["help", "make easier", "make an action or process easier"] },
  { term: "prior to", plain: ["before", "before", "before"] },
  { term: "subsequent to", plain: ["after", "after", "after"] },
  { term: "in the event that", plain: ["if", "if", "if"] }
];

export const DENSE_SAMPLES = [
  {
    title: "Law · Rental agreement",
    text: "Notwithstanding any other provision herein, the tenant shall indemnify the owner for losses arising from a breach of this agreement. The parties acknowledge that liability is limited to direct damages, and that jurisdiction shall be determined by the property's location. If either party fails to provide written notice within 30 days, the agreement remains in effect."
  },
  {
    title: "Physics · Quantum measurement",
    text: "In quantum mechanics, a system may exist in a superposition of possible states until a measurement is made. Entanglement means that measurements of distant particles can be related, even when the particles are far apart. The wave function predicts the probabilities of outcomes, while decoherence occurs when interaction with the surroundings disrupts delicate quantum behavior."
  },
  {
    title: "Economics · Everyday choices",
    text: "Because resources are scarce, every choice has an opportunity cost: the value of the best alternative that is given up. Inflation describes a sustained increase in the general price level, which can reduce the purchasing power of money. At equilibrium, the quantity supplied and the quantity demanded are balanced at a particular price."
  },
  {
    title: "Biology · Living systems",
    text: "Photosynthesis allows plants to convert light energy into chemical energy stored in sugars. Homeostasis keeps internal conditions within a range that supports life, while mitochondria help cells release usable energy from nutrients. A pathogen can disrupt these processes, and biodiversity can affect how ecosystems respond to disease and environmental change."
  }
];

const wordPattern = /[A-Za-z]+(?:['’][A-Za-z]+)?/g;
function syllables(word: string): number {
  const clean = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!clean) return 1;
  if (clean.length <= 3) return 1;
  const groups = clean.match(/[aeiouy]+/g)?.length ?? 1;
  const silentE = /e$/.test(clean) && !/(le|ye)$/.test(clean);
  return Math.max(1, groups - (silentE ? 1 : 0));
}

export function splitSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];
  const chunks = normalized.match(/[^.!?]+(?:[.!?]+|$)/g) ?? [normalized];
  const output: string[] = [];
  for (const chunk of chunks) {
    const sentence = chunk.trim();
    if (!sentence) continue;
    // Break only at strong clause boundaries. Negations, quantities and names stay intact.
    const pieces = sentence.split(/[,;]\s+(?=(?:which|while|whereas|although|because|therefore|and|but)\b)/i);
    for (const [index, piece] of pieces.entries()) {
      const clean = piece.trim();
      output.push(index > 0 ? clean[0].toUpperCase() + clean.slice(1) : clean);
    }
  }
  return output;
}

export function scoreReadability(text: string): ReadabilityReport {
  const words = text.match(wordPattern) ?? [];
  const sentences = splitSentences(text);
  const wordCount = words.length;
  if (!wordCount) return { fleschReadingEase: 0, gradeLevel: 0, ageLabel: "No text", averageSentenceLength: 0, hardWordCount: 0, label: "Easy" };
  const sentenceCount = Math.max(1, sentences.length);
  const syllableCount = words.reduce((sum, word) => sum + syllables(word), 0);
  const asl = wordCount / sentenceCount;
  const asw = syllableCount / wordCount;
  const ease = Math.max(0, Math.min(100, 206.835 - 1.015 * asl - 84.6 * asw));
  const grade = Math.max(0, Math.round((0.39 * asl + 11.8 * asw - 15.59) * 10) / 10);
  const hard = words.filter((word) => syllables(word) >= 3).length;
  return {
    fleschReadingEase: Math.round(ease),
    gradeLevel: grade,
    ageLabel: grade <= 5 ? "About age 10–11" : grade <= 8 ? `About age ${Math.round(grade + 5)}` : `About grade ${Math.ceil(grade)}`,
    averageSentenceLength: Math.round(asl * 10) / 10,
    hardWordCount: hard,
    label: ease >= 70 ? "Easy" : ease >= 50 ? "Moderate" : "Dense"
  };
}

function escapeRegExp(value: string): string { return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

export function simplifyText(text: string, level: SimplifyLevel = 1): SimplificationResult {
  const originalText = text.trim();
  let rewritten = originalText;
  for (const rule of [...GLOSSARY].sort((a, b) => b.term.length - a.term.length)) {
    const re = new RegExp(`\\b${escapeRegExp(rule.term)}\\b`, "gi");
    rewritten = rewritten.replace(re, (match) => {
      const replacement = rule.plain[level - 1];
      return /^[A-Z]/.test(match) ? replacement[0].toUpperCase() + replacement.slice(1) : replacement;
    });
  }
  const sentences = splitSentences(rewritten);
  const compact: string[] = [];
  for (const sentence of sentences) {
    const words = sentence.match(wordPattern)?.length ?? 0;
    if (words <= 24) { compact.push(sentence); continue; }
    // Split at safe clause connectors; retain the connector so cause and negation are preserved.
    const parts = sentence.split(/\s+(?=(?:and|but|while|because|although|which)\b)/i);
    if (parts.length > 1) compact.push(...parts.map((part, index) => {
      const clean = part.trim();
      return index > 0 ? clean[0].toUpperCase() + clean.slice(1) : clean;
    }));
    else compact.push(sentence);
  }
  rewritten = compact.map((sentence, index) => {
    const trimmed = sentence.replace(/[.!?]+$/, "");
    return index < compact.length - 1 ? `${trimmed}.` : `${trimmed}${/[.!?]$/.test(sentence) ? "" : "."}`;
  }).join(" ").replace(/\s+([,.!?;:])/g, "$1");
  const replacements: ReplacedTerm[] = [];
  for (const rule of GLOSSARY) {
    const plainMeaning = rule.plain[level - 1];
    const re = new RegExp(`\\b${escapeRegExp(plainMeaning)}\\b`, "gi");
    let match: RegExpExecArray | null;
    while ((match = re.exec(rewritten)) !== null) {
      replacements.push({ term: match[0], plainMeaning: `${rule.term}: ${plainMeaning}`, startIndex: match.index, endIndex: match.index + match[0].length });
    }
  }
  replacements.sort((a, b) => a.startIndex - b.startIndex);
  return { originalText, simplifiedText: rewritten, before: scoreReadability(originalText), after: scoreReadability(rewritten), replacements };
}
