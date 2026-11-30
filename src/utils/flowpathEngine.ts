import type {
  DebugTrace,
  ExtractedCommandResult,
  ExtractedContent,
  ExtractedItem,
  FlowPathFormatId,
  FlowPathResult,
  FormatDefinition,
  FormattedSection,
  OutputItem,
  ParseOutcome,
  ValidationResult,
} from "../types/flowpath";

export const FLOWPATH_FORMATS: FormatDefinition[] = [
  {
    id: "resume",
    label: "Résumé Bullet",
    exampleCommand: "FlowPath into a résumé bullet",
    tier: "primary",
  },
  {
    id: "github-readme",
    label: "GitHub README",
    exampleCommand: "FlowPath into a GitHub README",
    tier: "primary",
  },
  {
    id: "interview",
    label: "Interview Answer",
    exampleCommand: "FlowPath into an interview answer",
    tier: "primary",
  },
  {
    id: "linkedin",
    label: "LinkedIn Post",
    exampleCommand: "FlowPath into a LinkedIn post",
    tier: "primary",
  },
  {
    id: "checklist",
    label: "Checklist",
    exampleCommand: "FlowPath into a checklist",
    tier: "more",
  },
  {
    id: "project-summary",
    label: "Project Summary",
    exampleCommand: "FlowPath into a project summary",
    tier: "more",
  },
  {
    id: "presentation-outline",
    label: "Presentation Outline",
    exampleCommand: "FlowPath into a presentation outline",
    tier: "more",
  },
  {
    id: "email",
    label: "Email",
    exampleCommand: "FlowPath into an email",
    tier: "more",
  },
  {
    id: "notes",
    label: "Notes",
    exampleCommand: "FlowPath into notes",
    tier: "more",
  },
  {
    id: "case-study",
    label: "Project Case Study",
    exampleCommand: "FlowPath into a project case study",
    tier: "more",
  },
  {
    id: "cover-letter",
    label: "Cover Letter Paragraph",
    exampleCommand: "FlowPath into a cover letter paragraph",
    tier: "more",
  },
];

export const EXAMPLE_TRACKMATE_INPUT =
  "I built TrackMate because students constantly miss hackathon, scholarship, and placement deadlines every semester. Important dates and application links get scattered across Discord messages, campus posters, shared spreadsheets, email threads, and group chats, making it easy to overlook requirements until the last minute. TrackMate captures those scattered opportunities in one structured timeline, highlights upcoming submission windows, and recommends the exact next step a student should finish first. Classmates tested the tracker during midterms to keep track of internship applications and team registration deadlines without switching between five different apps. FlowPath into a résumé bullet.";

const FORMAT_LABELS: Record<FlowPathFormatId, string> = {
  resume: "Résumé Bullet",
  "github-readme": "GitHub README",
  interview: "Interview Answer",
  linkedin: "LinkedIn Post",
  checklist: "Checklist",
  email: "Email",
  notes: "Notes",
  "project-summary": "Project Summary",
  "presentation-outline": "Presentation Outline",
  "case-study": "Project Case Study",
  "cover-letter": "Cover Letter Paragraph",
};

const FORMAT_MATCHERS: { id: FlowPathFormatId; label: string; patterns: RegExp[] }[] = [
  {
    id: "resume",
    label: FORMAT_LABELS.resume,
    patterns: [
      /\br[ée]sum[ée]\s*bullets?\b/i,
      /\bresume\s*bullets?\b/i,
      /\br[ée]sum[ée]\b/i,
      /\bcv\b/i,
      /\b(?:a|one|single)\s+bullet(?:\s+point)?\b/i,
    ],
  },
  {
    id: "github-readme",
    label: FORMAT_LABELS["github-readme"],
    patterns: [/\bgithub\s*read\s*me\b/i, /\bgithub\b/i, /\bread\s*me\b/i, /\brepository\b/i, /\brepo\b/i],
  },
  {
    id: "interview",
    label: FORMAT_LABELS.interview,
    patterns: [/\binterview(?:\s+(?:answers?|responses?|prep|explanation))?\b/i],
  },
  {
    id: "linkedin",
    label: FORMAT_LABELS.linkedin,
    patterns: [/\blinked\s*in(?:\s+posts?)?\b/i],
  },
  {
    id: "checklist",
    label: FORMAT_LABELS.checklist,
    patterns: [
      /\bcheck\s*lists?\b/i,
      /\bcheck\s*box(?:es)?\b/i,
      /\btask\s*lists?\b/i,
      /\bto[\s-]?do(?:\s*list)?\b/i,
      /\bbullet\s+points\b/i,
    ],
  },
  {
    id: "email",
    label: FORMAT_LABELS.email,
    patterns: [/\b(?:formal\s+)?emails?\b/i, /\bmessage\b/i],
  },
  {
    id: "notes",
    label: FORMAT_LABELS.notes,
    patterns: [/\bnotes?\b/i],
  },
  {
    id: "project-summary",
    label: FORMAT_LABELS["project-summary"],
    patterns: [/\bproject\s+summar(?:y|ies)\b/i, /\bsummar(?:y|ies)\b/i],
  },
  {
    id: "presentation-outline",
    label: FORMAT_LABELS["presentation-outline"],
    patterns: [
      /\bpresentation(?:\s+outline)?\b/i,
      /\bslide(?:\s*deck|\s*outline|s)?\b/i,
      /\bdeck\b/i,
      /\boutline\b/i,
    ],
  },
  {
    id: "case-study",
    label: FORMAT_LABELS["case-study"],
    patterns: [/\bcase\s*stud(?:y|ies)\b/i],
  },
  {
    id: "cover-letter",
    label: FORMAT_LABELS["cover-letter"],
    patterns: [/\bcover\s*letter\b/i],
  },
];

const NUMBER_WORDS: Record<string, string> = {
  zero: "0",
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  eleven: "11",
  twelve: "12",
  thirteen: "13",
  fourteen: "14",
  fifteen: "15",
  sixteen: "16",
  seventeen: "17",
  eighteen: "18",
  nineteen: "19",
  twenty: "20",
};

const DIGIT_TO_WORD: Record<string, string> = Object.fromEntries(
  Object.entries(NUMBER_WORDS).map(([w, d]) => [d, w])
);

const ACTION_VERBS = new Set([
  "go",
  "take",
  "bring",
  "pack",
  "carry",
  "grab",
  "buy",
  "get",
  "collect",
  "gather",
  "prepare",
  "submit",
  "email",
  "send",
  "return",
  "check",
  "clear",
  "clean",
  "wipe",
  "unplug",
  "lock",
  "visit",
  "meet",
  "call",
  "review",
  "attach",
  "upload",
  "download",
  "write",
  "finish",
  "complete",
  "sign",
  "verify",
  "confirm",
  "organize",
  "schedule",
  "update",
  "bag",
  "put",
  "keep",
  "drop",
  "pick",
  "pay",
  "book",
  "register",
  "apply",
  "follow",
  "test",
  "share",
  "print",
  "charge",
  "message",
  "text",
  "remind",
  "renew",
  "water",
  "feed",
  "backup",
  "save",
  "notify",
  "inform",
  "reply",
  "respond",
  "deliver",
  "hand",
  "mail",
  "post",
  "scan",
  "fill",
  "empty",
  "sort",
  "label",
  "tie",
  "dispose",
  "throw",
  "move",
  "shut",
  "close",
  "open",
  "start",
  "stop",
  "cancel",
  "reschedule",
  "attend",
  "join",
  "finalize",
  "proofread",
  "edit",
  "format",
  "export",
  "push",
  "commit",
  "deploy",
  "run",
  "debug",
  "build",
  "create",
  "set",
  "place",
  "store",
  "arrange",
  "remove",
  "delete",
  "replace",
  "copy",
  "thank",
  "invite",
  "contact",
  "reach",
  "log",
  "track",
  "record",
  "transfer",
  "withdraw",
  "deposit",
  "settle",
  "claim",
  "request",
  "wash",
  "iron",
  "fold",
  "fix",
  "repair",
  "install",
  "turn",
  "switch",
  "unlock",
  "reserve",
  "ask",
  "tell",
  "read",
  "study",
  "practice",
]);

const AMBIGUOUS_NOUN_VERBS = new Set([
  "book",
  "check",
  "email",
  "message",
  "text",
  "lock",
  "sign",
  "water",
  "iron",
  "study",
  "practice",
  "test",
  "call",
  "print",
  "bag",
  "charge",
  "clean",
  "backup",
  "share",
  "review",
  "update",
  "fix",
  "repair",
  "visit",
  "switch",
  "turn",
  "reserve",
  "read",
  "transfer",
  "deposit",
  "request",
  "claim",
  "drop",
  "pick",
  "push",
  "run",
  "set",
  "place",
  "store",
  "sort",
  "label",
  "mail",
  "post",
  "scan",
  "fill",
  "track",
  "record",
  "open",
  "close",
  "shut",
  "hand",
  "copy",
  "format",
  "edit",
  "build",
  "start",
  "stop",
  "wash",
  "fold",
]);

const DISTRIBUTABLE_VERBS = new Set([
  "take",
  "bring",
  "pack",
  "carry",
  "grab",
  "buy",
  "get",
  "collect",
  "gather",
  "prepare",
  "send",
  "return",
  "check",
  "clear",
  "wipe",
  "unplug",
  "bag",
  "include",
  "keep",
  "attach",
  "charge",
  "wash",
  "iron",
  "fold",
]);

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "and",
  "or",
  "but",
  "so",
  "yet",
  "for",
  "nor",
  "in",
  "on",
  "at",
  "to",
  "from",
  "by",
  "with",
  "of",
  "as",
  "into",
  "onto",
  "about",
  "across",
  "through",
  "between",
  "during",
  "this",
  "that",
  "these",
  "those",
  "my",
  "your",
  "our",
  "his",
  "her",
  "their",
  "its",
  "i",
  "we",
  "you",
  "they",
  "he",
  "she",
  "it",
  "me",
  "us",
  "them",
  "am",
  "is",
  "are",
  "was",
  "were",
  "be",
  "been",
  "being",
  "have",
  "has",
  "had",
  "do",
  "does",
  "did",
  "need",
  "should",
  "must",
  "will",
  "would",
  "can",
  "could",
  "also",
  "very",
  "just",
  "only",
  "more",
  "most",
  "other",
  "some",
  "each",
  "every",
  "all",
  "both",
  "what",
  "which",
  "who",
  "when",
  "where",
  "why",
  "how",
  "there",
  "here",
  "using",
  "use",
]);

const NON_NAME_CAPITALIZED = new Set([
  "I",
  "We",
  "You",
  "They",
  "He",
  "She",
  "It",
  "The",
  "A",
  "An",
  "This",
  "That",
  "These",
  "Those",
  "Before",
  "After",
  "If",
  "Otherwise",
  "Unless",
  "When",
  "While",
  "Until",
  "Students",
  "Classmates",
  "Take",
  "Submit",
  "Email",
  "Return",
  "Check",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
  "PM",
  "AM",
  "GitHub",
  "README",
  "LinkedIn",
  "React",
  "JavaScript",
  "TypeScript",
  "Python",
  "HTML",
  "CSS",
  "SQL",
  "Discord",
]);

function normalizeSpacing(text: string): string {
  return text.replace(/[ \t]+/g, " ").replace(/\s*\n+\s*/g, " ").trim();
}

function capitalizeFirst(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function ensurePeriod(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
}

function stripTrailingPunct(text: string): string {
  return text.trim().replace(/[.!?]+$/, "").trim();
}

function splitSentences(text: string): string[] {
  const normalized = normalizeSpacing(text);
  if (!normalized) return [];

  const placeholderMap: string[] = [];
  const protectedText = normalized.replace(
    /https?:\/\/\S+|www\.\S+|\b\d+\.\d+\b/gi,
    (match) => {
      const idx = placeholderMap.length;
      placeholderMap.push(match);
      return `__FP_TOK_${idx}__`;
    }
  );

  const raw = protectedText.match(/[^.!?]+[.!?]*/g) || [protectedText];
  return raw
    .map((segment) =>
      segment
        .replace(/__FP_TOK_(\d+)__/g, (_, i) => placeholderMap[Number(i)] || "")
        .trim()
    )
    .filter(Boolean);
}

export function normalizeCommandPhrase(rawCommand: string): string {
  return normalizeSpacing(rawCommand)
    .replace(/\bflow[\s-]?path\b/gi, "flowpath")
    .replace(/\bin\s+to\b/gi, "into")
    .replace(/\bcheck\s+lists?\b/gi, (m) => (m.toLowerCase().endsWith("s") ? "checklists" : "checklist"))
    .replace(/\bcheck\s+box(?:es)?\b/gi, (m) => (m.toLowerCase().endsWith("es") ? "checkboxes" : "checkbox"))
    .replace(/\bread\s+me\b/gi, "readme")
    .replace(/\blinked\s+in\b/gi, "linkedin")
    .replace(/\bgit\s+hub\b/gi, "github")
    .replace(/\br[ée]sum[ée]s?\b/gi, "resume")
    .replace(/\btask\s+lists?\b/gi, "task list")
    .replace(/\bto[\s-]?do\s+lists?\b/gi, "todo list");
}

function matchFormatFromCommand(commandText: string): { id: FlowPathFormatId; label: string } | null {
  const normalizedCmd = normalizeCommandPhrase(commandText);
  for (const matcher of FORMAT_MATCHERS) {
    if (matcher.patterns.some((pattern) => pattern.test(normalizedCmd))) {
      return { id: matcher.id, label: matcher.label };
    }
  }
  return null;
}

/**
 * Step 1 & 2 of FlowPath architecture:
 * Preserves originalText verbatim and strips ONLY the matched command phrase and immediate surrounding punctuation.
 */
export function extractFlowPathCommand(input: string): ExtractedCommandResult {
  const originalText = input;
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      originalText,
      contentText: "",
      format: null,
      command: "",
      confidence: 0,
    };
  }

  const triggerRegex = /\b(?:hey\s+|ok(?:ay)?\s+|so\s+)?flow[\s-]?path\b/gi;
  const matches: RegExpExecArray[] = [];
  let current: RegExpExecArray | null;
  while ((current = triggerRegex.exec(trimmed)) !== null) {
    matches.push(current);
  }

  if (matches.length === 0) {
    return {
      originalText,
      contentText: trimmed,
      format: null,
      command: "",
      confidence: 0,
    };
  }

  const firstMatch = matches[0];
  const lastMatch = matches[matches.length - 1];

  // Beginning-of-input command detection
  if (firstMatch.index === 0 && matches.length === 1) {
    const sepMatch = trimmed.match(
      /^((?:hey\s+|ok(?:ay)?\s+|so\s+)?flow[\s-]?path(?:\s+in[\s-]?to)?[^.!?:;\n]{0,80}?)\s*(?:[:;—–-]+|[.!?]+)\s+(.+)$/i
    );
    if (sepMatch) {
      const candidateCmd = sepMatch[1].trim();
      const candidateBody = sepMatch[2].trim();
      const fmt = matchFormatFromCommand(candidateCmd);
      if (candidateBody && (fmt || /\bin[\s-]?to\b/i.test(candidateCmd))) {
        return {
          originalText,
          contentText: candidateBody,
          format: fmt ? fmt.id : null,
          command: candidateCmd,
          confidence: fmt ? 0.98 : 0.45,
        };
      }
    }

    const leadingFormatRegex =
      /^((?:hey\s+|ok(?:ay)?\s+|so\s+)?flow[\s-]?path(?:\s+in[\s-]?to)?(?:\s+(?:a|an|the))?\s+(?:r[ée]sum[ée]\s*bullets?|resume\s*bullets?|cv|git\s*hub\s+read\s*me|github\s+readme|readme|interview(?:\s+(?:answers?|responses?))?|linked\s*in(?:\s+posts?)?|check\s*lists?|check\s*box(?:es)?|task\s*lists?|to[\s-]?do(?:\s*list)?|notes?|formal\s+emails?|emails?|presentation(?:\s+outlines?)?|project\s+summar(?:y|ies)|project\s+case\s+stud(?:y|ies)|case\s*stud(?:y|ies)|cover\s+letter(?:\s+paragraph)?))\s+(.+)$/i;
    const unpunctMatch = trimmed.match(leadingFormatRegex);
    if (unpunctMatch) {
      const matchedCmd = unpunctMatch[1].trim();
      const fmt = matchFormatFromCommand(matchedCmd);
      return {
        originalText,
        contentText: unpunctMatch[2].trim(),
        format: fmt ? fmt.id : null,
        command: matchedCmd,
        confidence: fmt ? 0.94 : 0.4,
      };
    }
  }

  // End-of-input command detection
  const trailingCmd = trimmed.slice(lastMatch.index).trim();
  const fmt = matchFormatFromCommand(trailingCmd);
  const hasIntoKeyword = /\bflow[\s-]?path\s+in[\s-]?to\b/i.test(trailingCmd);
  const isShortTrailingClause = trailingCmd.split(/\s+/).length <= 12;

  if (fmt || hasIntoKeyword || isShortTrailingClause) {
    const contentText = trimmed
      .slice(0, lastMatch.index)
      .replace(/[\s,;:-]+$/, "")
      .trim();

    return {
      originalText,
      contentText,
      format: fmt ? fmt.id : null,
      command: trailingCmd,
      confidence: fmt ? (hasIntoKeyword ? 0.99 : 0.88) : 0.4,
    };
  }

  return {
    originalText,
    contentText: trimmed,
    format: null,
    command: "",
    confidence: 0,
  };
}

/**
 * Compatibility helper for live preview in VoiceDashboard.
 */
export function extractCommandBoundary(rawInput: string) {
  const res = extractFlowPathCommand(rawInput);
  return {
    cleanedInput: rawInput.trim(),
    capturedThought: res.contentText,
    detectedCommand: res.command,
    hasTrigger: Boolean(res.command),
  };
}

function replaceLeadingNumberWord(item: string): string {
  return item.replace(
    /^(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty)\b/i,
    (word) => NUMBER_WORDS[word.toLowerCase()] || word
  );
}

const VERB_COMPLEMENT_SIGNALS = new Set([
  "the",
  "a",
  "an",
  "my",
  "your",
  "our",
  "his",
  "her",
  "their",
  "its",
  "this",
  "that",
  "these",
  "those",
  "all",
  "every",
  "both",
  "each",
  "some",
  "any",
  "more",
  "remaining",
  "out",
  "up",
  "down",
  "off",
  "on",
  "in",
  "at",
  "to",
  "for",
  "with",
  "from",
  "back",
  "away",
  "me",
  "him",
  "us",
  "them",
  "it",
  "everything",
  "everyone",
  "someone",
  "anything",
]);

const COMPOUND_NOUN_SECOND_WORDS = new Set([
  "bottle",
  "bottles",
  "guide",
  "guides",
  "notes",
  "table",
  "tables",
  "desk",
  "desks",
  "sheet",
  "sheets",
  "list",
  "lists",
  "address",
  "addresses",
  "message",
  "messages",
  "case",
  "cases",
  "cable",
  "cables",
  "latch",
  "latches",
  "key",
  "keys",
  "card",
  "cards",
  "slip",
  "slips",
  "form",
  "forms",
  "bag",
  "bags",
  "drawer",
  "drawers",
  "clothes",
  "drive",
  "drives",
]);

const SINGULARIZABLE_MEDIA_NOUNS: Record<string, string> = {
  photos: "photo",
  pictures: "picture",
  images: "image",
  videos: "video",
  screenshots: "screenshot",
  copies: "copy",
  scans: "scan",
  recordings: "recording",
  clips: "clip",
  samples: "sample",
};

const MODAL_SUBJECT_WRAPPER_REGEX =
  /^(?:(?:i|we)\s+(?:also\s+|still\s+|definitely\s+|really\s+)?(?:need to|have to|have got to|got to|must|should|ought to|will|plan to|want to|am going to|are going to)|remember to|don't forget to|do not forget to|make sure to|be sure to|please)\s+(.+)$/i;

const LEADING_CONTEXT_PREFIX_REGEX =
  /^((?:before|after|once|when|whenever|while|until|unless|if|during|in\s+order\s+to)\b[^,]+),\s*(.+)$/i;

function stripModalWrapper(clause: string): string {
  const trimmed = clause.trim();
  const m = trimmed.match(MODAL_SUBJECT_WRAPPER_REGEX);
  return m ? m[1].trim() : trimmed;
}

function startsWithNewActionClause(candidate: string, prevChunk: string): boolean {
  const trimmed = candidate
    .trim()
    .replace(/^(?:also|then|finally|next|afterward|afterwards)\s+/i, "")
    .trim();
  if (!trimmed) return false;

  // Ensure the previous chunk has at least a verb + complement (>= 2 words), so "sign and submit the form" stays together
  if (prevChunk.trim().split(/\s+/).length < 2) {
    return false;
  }

  if (MODAL_SUBJECT_WRAPPER_REGEX.test(trimmed)) {
    return true;
  }

  const words = trimmed.split(/\s+/);
  const rawFirst = words[0] || "";
  const firstAlpha = rawFirst.toLowerCase().replace(/[^a-z]/g, "");
  if (!firstAlpha || !ACTION_VERBS.has(firstAlpha)) {
    return false;
  }

  // Mid-sentence capitalized token that isn't a known verb start is usually a proper noun
  if (/^[A-Z]/.test(rawFirst) && words.length === 1) {
    return false;
  }

  const restWords = words.slice(1);
  if (restWords.length === 0) {
    return false;
  }

  const secondAlpha = restWords[0].toLowerCase().replace(/[^a-z0-9]/g, "");

  if (AMBIGUOUS_NOUN_VERBS.has(firstAlpha)) {
    if (COMPOUND_NOUN_SECOND_WORDS.has(secondAlpha)) {
      return false;
    }
    if (VERB_COMPLEMENT_SIGNALS.has(secondAlpha) || NUMBER_WORDS[secondAlpha] || /^\d/.test(secondAlpha)) {
      return true;
    }
    if (/^[A-Z]/.test(restWords[0])) {
      return true;
    }
    // If previous chunk ended inside an "of ..." object enumeration (e.g., "photos of the walls, window, and door"), don't split bare nouns
    if (/\bof\s+(?:the|my|your|our|a|an)?\s*[^,]+(?:,\s*[^,]+)*$/i.test(prevChunk.trim())) {
      return false;
    }
    return restWords.length >= 2;
  }

  return true;
}

function looksLikeActionClause(clause: string): boolean {
  const cleaned = clause
    .trim()
    .replace(/^(?:then|afterward|afterwards|finally|also|next)\s+/i, "");
  const firstWord = cleaned.split(/\s+/)[0]?.toLowerCase().replace(/[^a-z]/g, "") || "";
  return ACTION_VERBS.has(firstWord);
}

/**
 * Splits a multi-action sentence body at comma / conjunction boundaries ONLY when
 * the right-hand side begins a genuine new action clause rather than an object in a list.
 */
function splitTopLevelActionClauses(body: string): string[] {
  const clean = stripTrailingPunct(body);
  if (!clean) return [];

  const sepRegex = /\s*;\s*|\s*,\s+(?:(?:and\s+then|and|then)\s+)?|\s+(?:and\s+then|then|and)\s+/gi;
  const chunks: string[] = [];
  let chunkStart = 0;
  let m: RegExpExecArray | null;

  while ((m = sepRegex.exec(clean)) !== null) {
    const currentChunk = clean.slice(chunkStart, m.index).trim();
    const afterText = clean.slice(m.index + m[0].length).trim();

    if (currentChunk && afterText && startsWithNewActionClause(afterText, currentChunk)) {
      chunks.push(currentChunk);
      chunkStart = m.index + m[0].length;
    }
  }

  const tail = clean.slice(chunkStart).trim();
  if (tail) {
    chunks.push(tail);
  }

  return chunks.map((c) => stripModalWrapper(c)).filter(Boolean);
}

function splitPreservingDeterminers(listStr: string): string[] {
  const rawParts = listStr
    .split(/,\s*(?:and\s+)?/i)
    .flatMap((chunk) => {
      const trimmed = chunk.trim();
      if (!trimmed) return [];
      if (/\s+and\s+/i.test(trimmed) && !/\b(both|either|neither|between)\b/i.test(trimmed)) {
        return trimmed.split(/\s+and\s+/i);
      }
      return [trimmed];
    })
    .map((s) => s.trim())
    .filter(Boolean);

  if (rawParts.length === 0) return [];

  const firstDetMatch = rawParts[0].match(
    /^(all\s+my|all\s+the|all\s+remaining|every|each|my|your|our|his|her|their|its|the|this|that|these|those)\s+(.+)$/i
  );
  const sharedDet = firstDetMatch ? firstDetMatch[1] : null;

  return rawParts.map((part, idx) => {
    if (idx === 0 || !sharedDet) return part;
    const alreadyHasDetOrQty =
      /^(?:a|an|the|my|your|our|his|her|their|its|this|that|these|those|all|every|each|some|any|no|both|two|three|four|five|six|seven|eight|nine|ten|\d+)\b/i.test(
        part
      );
    return alreadyHasDetOrQty ? part : `${sharedDet} ${part}`;
  });
}

function addIndefiniteArticle(phrase: string): string {
  const trimmed = phrase.trim();
  if (/^(?:a|an|the|my|your|our|his|her|their|its)\b/i.test(trimmed)) {
    return trimmed;
  }
  const useAn = /^[aeiou]/i.test(trimmed) && !/^(?:uni|use|eu)/i.test(trimmed);
  return `${useAn ? "an" : "a"} ${trimmed}`;
}

function expandSingleActionClause(
  clause: string
): { text: string; normalizedText: string; isListItem: boolean }[] {
  const clean = stripTrailingPunct(clause);
  if (!clean) return [];

  // Never split clauses bound by "both ... and ...", "between ... and ...", "either ... or ..."
  if (/\b(both|either|neither|between|along with|together with|as well as)\b/i.test(clean)) {
    return [
      {
        text: clean,
        normalizedText: capitalizeFirst(clean),
        isListItem: false,
      },
    ];
  }

  // Handle plural media/copy nouns followed by "of X, Y, and Z":
  // e.g., "take timestamped photos of the walls, window, and door" ->
  // "Take a timestamped photo of the walls", "Take a timestamped photo of the window", "Take a timestamped photo of the door"
  const pluralOfMatch = clean.match(
    /^([a-z]+)\s+(?:(?:some|several|multiple|a\s+few)\s+)?(.+?)\s+(of|for|about)\s+(.+)$/i
  );
  if (pluralOfMatch) {
    const verb = pluralOfMatch[1].toLowerCase();
    const objPhrase = pluralOfMatch[2].trim();
    const prep = pluralOfMatch[3].toLowerCase();
    const listStr = pluralOfMatch[4].trim();
    const objWords = objPhrase.split(/\s+/);
    const lastWordLower = objWords[objWords.length - 1]?.toLowerCase() || "";
    const singularNoun = SINGULARIZABLE_MEDIA_NOUNS[lastWordLower];

    if (singularNoun && (listStr.includes(",") || /\band\b/i.test(listStr))) {
      const targets = splitPreservingDeterminers(listStr);
      if (targets.length >= 2) {
        const singularPhrase = addIndefiniteArticle(
          [...objWords.slice(0, -1), singularNoun].join(" ")
        );
        return targets.map((target) => {
          const phrase = `${verb} ${singularPhrase} ${prep} ${target}`;
          return {
            text: phrase,
            normalizedText: capitalizeFirst(phrase),
            isListItem: true,
          };
        });
      }
    }
  }

  // Handle distributable verb + coordinated direct objects (without trailing shared prepositional destination/recipient)
  const verbObjMatch = clean.match(/^([a-z]+)\s+(.+)$/i);
  if (verbObjMatch) {
    const verb = verbObjMatch[1].toLowerCase();
    const remainder = verbObjMatch[2].trim();
    const hasTrailingPrepClause = /\s+(?:to|from|at|in|on|into|onto|for|with|before|after|by|until|during)\s+\S+/i.test(
      remainder
    );

    if (
      DISTRIBUTABLE_VERBS.has(verb) &&
      !hasTrailingPrepClause &&
      (remainder.includes(",") || /\band\b/i.test(remainder))
    ) {
      const objects = splitPreservingDeterminers(remainder);
      if (objects.length >= 2) {
        return objects.map((obj) => {
          const phrase = `${verb} ${obj}`;
          return {
            text: phrase,
            normalizedText: capitalizeFirst(phrase),
            isListItem: true,
          };
        });
      }
    }
  }

  return [
    {
      text: clean,
      normalizedText: capitalizeFirst(clean),
      isListItem: false,
    },
  ];
}

function hasDistinctDeferredTimeframe(actionText: string, prefix: string): boolean {
  const deferredRegex =
    /\b(next\s+(?:week|month|year|semester|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)|in\s+\d+\s+(?:days?|weeks?|months?)|a\s+few\s+days\s+later|later\s+(?:this|next)\s+\w+|afterwards?|once\s+(?:i|we)\s+get\s+home)\b/i;
  const actionMatch = actionText.match(deferredRegex);
  if (!actionMatch) return false;
  return !prefix.toLowerCase().includes(actionMatch[0].toLowerCase());
}

interface ExtractedTaskDraft {
  text: string;
  normalizedText: string;
  isListItem: boolean;
  sharedContext?: string;
}

function attachLeadingContextToTasks(
  prefix: string,
  tasks: { text: string; normalizedText: string; isListItem: boolean }[]
): ExtractedTaskDraft[] {
  const cleanPrefix = capitalizeFirst(prefix.trim().replace(/,+$/, ""));
  return tasks.map((task) => {
    if (hasDistinctDeferredTimeframe(task.text, cleanPrefix)) {
      return {
        text: task.text,
        normalizedText: capitalizeFirst(task.text),
        isListItem: task.isListItem,
      };
    }
    return {
      text: task.text,
      normalizedText: capitalizeFirst(task.text),
      isListItem: task.isListItem,
      sharedContext: cleanPrefix,
    };
  });
}

function extractChecklistTasksFromSentence(cleanSentence: string): ExtractedTaskDraft[] {
  const prefixMatch = cleanSentence.match(LEADING_CONTEXT_PREFIX_REGEX);
  if (prefixMatch) {
    const prefix = prefixMatch[1].trim();
    const rawBody = prefixMatch[2].trim();
    const strippedBody = stripModalWrapper(rawBody);
    const hasModal = strippedBody !== rawBody;

    if (hasModal || looksLikeActionClause(strippedBody)) {
      const actionClauses = splitTopLevelActionClauses(strippedBody);
      const expanded = actionClauses.flatMap((c) => expandSingleActionClause(c));
      if (expanded.length > 0) {
        return attachLeadingContextToTasks(prefix, expanded);
      }
    }

    if (/^(if|unless|when|whenever)\b/i.test(cleanSentence)) {
      return [
        {
          text: cleanSentence,
          normalizedText: capitalizeFirst(cleanSentence),
          isListItem: false,
        },
      ];
    }
  }

  if (/^(if|unless|otherwise|when|whenever)\b/i.test(cleanSentence)) {
    return [
      {
        text: cleanSentence,
        normalizedText: capitalizeFirst(cleanSentence),
        isListItem: false,
      },
    ];
  }

  const strippedModal = stripModalWrapper(cleanSentence);
  if (strippedModal !== cleanSentence || looksLikeActionClause(strippedModal)) {
    const actionClauses = splitTopLevelActionClauses(strippedModal);
    return actionClauses.flatMap((c) => expandSingleActionClause(c));
  }

  return [];
}

function deduplicateIdenticalListItems(items: ExtractedTaskDraft[]): ExtractedTaskDraft[] {
  const seen = new Set<string>();
  return items.filter((entry) => {
    const key = `${(entry.sharedContext || "").toLowerCase().trim()}::${entry.normalizedText.toLowerCase().trim()}`;
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

/**
 * Step 3 of FlowPath architecture:
 * Extract structured facts, actions, listItems, quantities, dates, deadlines,
 * names, technologies, links, conditions, sequenceSteps, and uncertaintyStatements.
 */
export function extractStructuredContent(contentText: string): ExtractedContent {
  const sentences = splitSentences(contentText);

  const facts: ExtractedItem[] = [];
  const actions: ExtractedItem[] = [];
  const listItems: ExtractedItem[] = [];
  const quantities: ExtractedItem[] = [];
  const dates: ExtractedItem[] = [];
  const deadlines: ExtractedItem[] = [];
  const names: ExtractedItem[] = [];
  const technologies: ExtractedItem[] = [];
  const links: ExtractedItem[] = [];
  const conditions: ExtractedItem[] = [];
  const sequenceSteps: ExtractedItem[] = [];
  const uncertaintyStatements: ExtractedItem[] = [];

  const seenListKeys = new Set<string>();

  sentences.forEach((sentence, idx) => {
    const clean = stripTrailingPunct(sentence);
    const lower = clean.toLowerCase();

    // 1. Uncertainty statements (preserve exact modality, mark confidence < 1)
    const hasUncertainty =
      /\b(planned to|plan to|planning to|wanted to|want to|hope to|intend to|have not completed|haven't completed|not completed yet|not yet complete|incomplete|may help|might help|prototype|yet)\b/i.test(
        lower
      );
    if (hasUncertainty) {
      uncertaintyStatements.push({
        text: sentence,
        normalizedText: sentence,
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "uncertainty",
        confidence: 0.72,
      });
    }

    // 2. Conditions ("if ...", "unless ...", "otherwise ...")
    if (/\b(if|unless|otherwise)\b/i.test(lower)) {
      const condMatch = clean.match(/\b((?:if|unless)\b[^,.!?]+|otherwise\b[^.!?]*)/gi);
      if (condMatch) {
        for (const c of condMatch) {
          conditions.push({
            text: c.trim(),
            normalizedText: capitalizeFirst(c.trim()),
            sourceSentence: sentence,
            sourceSentenceIndex: idx,
            type: "condition",
            confidence: 0.95,
          });
        }
      }
    }

    // 3. Sequence steps ("before ...", "after ...", "afterward", "then ...")
    const seqMatches =
      clean.match(/\b(before\s+[^,.!?]+|after\s+[^,.!?]+|afterward|next|then)\b/gi) || [];
    for (const seq of seqMatches) {
      sequenceSteps.push({
        text: seq.trim(),
        normalizedText: seq.trim(),
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "sequenceStep",
        confidence: 0.9,
      });
    }

    // 4. Dates & Deadlines
    const deadlineMatches =
      clean.match(
        /\b(?:before|by|until|due(?:\s+on)?)\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|tomorrow|next\s+week|the\s+end\s+of\s+[^,.!?]+|[A-Z][a-z]+\s+\d{1,2})(?:\s+at\s+\d{1,2}(?::\d{2})?\s*(?:AM|PM)?)?/gi
      ) || [];
    for (const dl of deadlineMatches) {
      deadlines.push({
        text: dl.trim(),
        normalizedText: dl.trim(),
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "deadline",
        confidence: 0.96,
      });
    }

    const dateMatches =
      clean.match(
        /\b(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|today|tomorrow|next\s+week|this\s+semester|every\s+semester|finals\s+week|midterms|\d{1,2}(?::\d{2})?\s*(?:AM|PM))\b/gi
      ) || [];
    for (const dt of dateMatches) {
      dates.push({
        text: dt.trim(),
        normalizedText: dt.trim(),
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "date",
        confidence: 0.92,
      });
    }

    // 5. Links
    const urlMatches = clean.match(/https?:\/\/\S+|www\.\S+/gi) || [];
    for (const url of urlMatches) {
      links.push({
        text: url,
        normalizedText: url,
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "link",
        confidence: 1,
      });
    }

    // 6. Quantities ("two shirts", "three notebooks", "1,200 items", "5 PM" excluded from pure item count if already a date)
    const qtyMatches =
      clean.match(
        /\b(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\d[\d,]*)\s+[a-z][a-z-]*(?:\s+[a-z][a-z-]*)?/gi
      ) || [];
    for (const q of qtyMatches) {
      if (/\b(?:AM|PM)\b/i.test(q)) continue;
      quantities.push({
        text: q.trim(),
        normalizedText: replaceLeadingNumberWord(q.trim()),
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "quantity",
        confidence: 0.96,
      });
    }

    // 7. Technologies & Tools
    const techRegex =
      /\b(React(?:\s+frontend)?|JavaScript|TypeScript|Python|HTML|CSS|Tailwind(?:\s+CSS)?|Node\.?js|Next\.?js|SQL|PostgreSQL|Firebase|GitHub|Discord|QR\s*scans?|local\s+formatting\s+logic|local\s+logic|frontend\s+prototype|frontend|backend|browser\s+speech\s+recognition|API|APIs)\b/gi;
    const techMatches = clean.match(techRegex) || [];
    for (const tech of techMatches) {
      technologies.push({
        text: tech.trim(),
        normalizedText: tech.trim(),
        sourceSentence: sentence,
        sourceSentenceIndex: idx,
        type: "technology",
        confidence: 0.95,
      });
    }

    // 8. Proper Names / Project Names
    const properMatches = clean.match(/\b[A-Z][A-Za-z0-9]*(?:\s+[A-Z][A-Za-z0-9]*)?\b/g) || [];
    for (const p of properMatches) {
      if (!NON_NAME_CAPITALIZED.has(p.trim())) {
        names.push({
          text: p.trim(),
          normalizedText: p.trim(),
          sourceSentence: sentence,
          sourceSentenceIndex: idx,
          type: "name",
          confidence: 0.9,
        });
      }
    }

    // 9. Actions & Checklist / Task List Items (preserving shared context & intra-sentence order)
    const extractedSentenceTasks = extractChecklistTasksFromSentence(clean);
    const dedupedSentenceTasks = deduplicateIdenticalListItems(extractedSentenceTasks);

    dedupedSentenceTasks.forEach((task, taskIdx) => {
      const targetKey = `${task.sharedContext ?? ""}::${task.normalizedText}`.toLowerCase();
      if (task.isListItem) {
        if (!seenListKeys.has(targetKey)) {
          seenListKeys.add(targetKey);
          listItems.push({
            text: task.text,
            normalizedText: task.normalizedText,
            sourceSentence: sentence,
            sourceSentenceIndex: idx,
            order: taskIdx,
            sharedContext: task.sharedContext,
            type: "listItem",
            confidence: hasUncertainty ? 0.72 : 0.95,
          });
        }
      } else {
        actions.push({
          text: task.text,
          normalizedText: task.normalizedText,
          sourceSentence: sentence,
          sourceSentenceIndex: idx,
          order: taskIdx,
          sharedContext: task.sharedContext,
          type: "action",
          confidence: hasUncertainty ? 0.72 : 0.94,
        });
      }
    });

    // 10. Base Fact Entry for every sentence (never discard any sentence!)
    facts.push({
      text: sentence,
      normalizedText: ensurePeriod(sentence),
      sourceSentence: sentence,
      sourceSentenceIndex: idx,
      type: "fact",
      confidence: hasUncertainty ? 0.72 : 0.96,
    });
  });

  return {
    sentences,
    facts,
    actions,
    listItems,
    quantities,
    dates,
    deadlines,
    names,
    technologies,
    links,
    conditions,
    sequenceSteps,
    uncertaintyStatements,
    originalText: contentText,
  };
}

function finalizeFormatterSections(
  extractedContent: ExtractedContent,
  sections: FormattedSection[]
): { sections: FormattedSection[]; plainOutput: string } {
  const coveredIndexes = new Set<number>();
  for (const sec of sections) {
    if (sec.items) {
      for (const item of sec.items) {
        for (const idx of item.sourceSentenceIndexes) {
          coveredIndexes.add(idx);
        }
      }
    }
  }

  const missingIndexes = extractedContent.sentences
    .map((_, idx) => idx)
    .filter((idx) => !coveredIndexes.has(idx));

  const finalSections = [...sections];
  if (missingIndexes.length > 0) {
    const extraItems: OutputItem[] = missingIndexes.map((idx) => ({
      outputText: ensurePeriod(extractedContent.sentences[idx]),
      sourceSentenceIndexes: [idx],
    }));
    finalSections.push({
      heading: "Additional details from the original input",
      content: extraItems.map((i) => i.outputText).join(" "),
      items: extraItems,
    });
  }

  const plainOutput = finalSections
    .map((sec) => (sec.heading ? `${sec.heading}\n${sec.content}` : sec.content))
    .join("\n\n");

  return { sections: finalSections, plainOutput };
}

function makeSentenceItem(extractedContent: ExtractedContent, idx: number, text?: string): OutputItem {
  return {
    outputText: ensurePeriod(text ?? extractedContent.sentences[idx] ?? ""),
    sourceSentenceIndexes: [idx],
  };
}

function classifyFactIndex(fact: ExtractedItem): {
  isProblem: boolean;
  isBuiltCompleted: boolean;
  isUncertainOrPlan: boolean;
  isHowOrFeature: boolean;
  isUsers: boolean;
  isLearning: boolean;
  isResult: boolean;
} {
  const lower = fact.text.toLowerCase();
  const isUncertainOrPlan = fact.confidence < 0.85;
  const isProblem =
    /\b(before\s+\w+|because|miss|missed|scattered|problem|issue|struggle|difficult|hard to|challenge|lack|confusing|lost|too many|waste|delay|delays|piling up|overlook|separately manage|search across|caused students)\b/i.test(
      lower
    );
  const isBuiltCompleted =
    !isUncertainOrPlan &&
    /^(i|we)\s+(built|created|developed|designed|made|led|organized|launched|started|initiated|completed|tested|partnered|handled)\b/i.test(
      lower
    );
  const isHowOrFeature =
    /\b(brings|captures|recommends|helps|allows|tracks|track|collects|organizes|educat|connects|works|turns|shows|sends|finds|matches|verifies|records|prevents|exports|highlights|manage)\b/i.test(
      lower
    );
  const isUsers = /\b(students|classmates|peers|users|teachers|faculty|freshmen|volunteers|applicants|customers)\b/i.test(
    lower
  );
  const isLearning = /\b(learned|learnt|taught me|realized|discovered|takeaway|insight)\b/i.test(lower);
  const isResult =
    /\b(doubled|collected over|reduced|showed how|tested|without forming|without switching|result)\b/i.test(lower);

  return {
    isProblem,
    isBuiltCompleted,
    isUncertainOrPlan,
    isHowOrFeature,
    isUsers,
    isLearning,
    isResult,
  };
}

function toSafeResumeSentence(fact: ExtractedItem): string {
  const sentence = ensurePeriod(fact.text);
  // If sentence is uncertain or planned, NEVER rewrite "planned" into "built"; preserve exact uncertainty wording!
  if (fact.confidence < 0.85) {
    const planMatch = sentence.match(
      /^(?:i|we)\s+(planned to|wanted to|hope to|intend to|am planning to|are planning to)\s+(.+)$/i
    );
    if (planMatch) {
      return ensurePeriod(
        `${capitalizeFirst(planMatch[1].toLowerCase())} ${planMatch[2]}`.replace(/\bbut\s+(?:i|we)\s+/i, "but ")
      );
    }
    return capitalizeFirst(sentence);
  }

  const builtMatch = sentence.match(
    /^(?:i|we)\s+(built|created|developed|designed|made|led|organized|launched|started|initiated|completed|tested|wrote|engineered|crafted|partnered|handled)\s+(.+)$/i
  );
  if (builtMatch) {
    return ensurePeriod(`${capitalizeFirst(builtMatch[1].toLowerCase())} ${builtMatch[2]}`);
  }

  return capitalizeFirst(sentence);
}

/**
 * Step 5 Deterministic Formatters (using ONLY values present in extractedContent)
 */
export function formatResume(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  if (extractedContent.facts.length === 0) {
    return {
      sections: [{ content: "• Details were not provided in the original input." }],
      plainOutput: "• Details were not provided in the original input.",
    };
  }

  const items: OutputItem[] = extractedContent.facts.map((fact) => ({
    outputText: `• ${toSafeResumeSentence(fact)}`,
    sourceSentenceIndexes: [fact.sourceSentenceIndex],
  }));

  return finalizeFormatterSections(extractedContent, [
    {
      content: items.map((i) => i.outputText).join("\n"),
      items,
    },
  ]);
}

export function formatGithubReadme(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const titleItems: OutputItem[] = [];
  if (extractedContent.names.length > 0) {
    const uniqueNames = Array.from(new Set(extractedContent.names.map((n) => n.text)));
    titleItems.push({
      outputText: uniqueNames[0],
      sourceSentenceIndexes: [extractedContent.names[0].sourceSentenceIndex],
    });
  }

  const overviewItems: OutputItem[] = [];
  const problemItems: OutputItem[] = [];
  const solutionItems: OutputItem[] = [];
  const featureItems: OutputItem[] = [];
  const statusItems: OutputItem[] = [];

  for (const fact of extractedContent.facts) {
    const cls = classifyFactIndex(fact);
    if (cls.isUncertainOrPlan) {
      statusItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isProblem) {
      problemItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isBuiltCompleted) {
      overviewItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isHowOrFeature) {
      solutionItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
      featureItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else {
      overviewItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    }
  }

  if (overviewItems.length === 0 && extractedContent.facts.length > 0) {
    overviewItems.push(makeSentenceItem(extractedContent, 0));
  }

  const techItems: OutputItem[] = [];
  if (extractedContent.technologies.length > 0) {
    const seen = new Set<string>();
    const uniqueTech: ExtractedItem[] = [];
    for (const t of extractedContent.technologies) {
      const k = t.text.toLowerCase();
      if (!seen.has(k)) {
        seen.add(k);
        uniqueTech.push(t);
      }
    }
    techItems.push({
      outputText: uniqueTech.map((t) => `• ${t.text}`).join("\n"),
      sourceSentenceIndexes: Array.from(new Set(uniqueTech.map((t) => t.sourceSentenceIndex))),
    });
  }

  const sections: FormattedSection[] = [
    {
      heading: "Title",
      content:
        titleItems.length > 0
          ? titleItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: titleItems,
    },
    {
      heading: "Overview",
      content:
        overviewItems.length > 0
          ? overviewItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: overviewItems,
    },
    {
      heading: "Problem",
      content:
        problemItems.length > 0
          ? problemItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: problemItems,
    },
    {
      heading: "Solution",
      content:
        solutionItems.length > 0
          ? solutionItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: solutionItems,
    },
    {
      heading: "Features",
      content:
        featureItems.length > 0
          ? featureItems.map((i) => `• ${i.outputText}`).join("\n")
          : "Details were not provided in the original input.",
      items: featureItems,
    },
    {
      heading: "Technologies",
      content:
        techItems.length > 0
          ? techItems.map((i) => i.outputText).join("\n")
          : "Details were not provided in the original input.",
      items: techItems,
    },
    {
      heading: "Current status",
      content:
        statusItems.length > 0
          ? statusItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: statusItems,
    },
  ];

  return finalizeFormatterSections(extractedContent, sections);
}

export function formatInterview(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const builtItems: OutputItem[] = [];
  const problemItems: OutputItem[] = [];
  const howItems: OutputItem[] = [];
  const learningItems: OutputItem[] = [];
  const resultItems: OutputItem[] = [];
  const planItems: OutputItem[] = [];

  for (const fact of extractedContent.facts) {
    const cls = classifyFactIndex(fact);
    if (cls.isUncertainOrPlan) {
      planItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isLearning) {
      learningItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isProblem) {
      problemItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isBuiltCompleted) {
      builtItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isResult) {
      resultItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else {
      howItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    }
  }

  const sections: FormattedSection[] = [
    {
      heading: builtItems.length > 0 ? "What I built" : "What I planned / worked on",
      content:
        builtItems.length > 0
          ? builtItems.map((i) => i.outputText).join(" ")
          : planItems.length > 0
            ? planItems.map((i) => i.outputText).join(" ")
            : "Details were not provided in the original input.",
      items: builtItems.length > 0 ? builtItems : planItems,
    },
    {
      heading: "The problem",
      content:
        problemItems.length > 0
          ? problemItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: problemItems,
    },
    {
      heading: "How it works",
      content:
        howItems.length > 0
          ? howItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: howItems,
    },
  ];

  if (builtItems.length > 0 && planItems.length > 0) {
    sections.push({
      heading: "Scope & planned status",
      content: planItems.map((i) => i.outputText).join(" "),
      items: planItems,
    });
  }
  if (learningItems.length > 0) {
    sections.push({
      heading: "Challenges or learning",
      content: learningItems.map((i) => i.outputText).join(" "),
      items: learningItems,
    });
  }
  if (resultItems.length > 0) {
    sections.push({
      heading: "Results",
      content: resultItems.map((i) => i.outputText).join(" "),
      items: resultItems,
    });
  }

  return finalizeFormatterSections(extractedContent, sections);
}

export function formatLinkedIn(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const opener: OutputItem[] = [];
  const problem: OutputItem[] = [];
  const details: OutputItem[] = [];
  const status: OutputItem[] = [];

  for (const fact of extractedContent.facts) {
    const cls = classifyFactIndex(fact);
    if (cls.isUncertainOrPlan) {
      status.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isProblem) {
      problem.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isBuiltCompleted) {
      opener.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else {
      details.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    }
  }

  const allItems = [...opener, ...problem, ...details, ...status];
  const paragraphs = [opener, problem, details, status]
    .filter((group) => group.length > 0)
    .map((group) => group.map((i) => i.outputText).join(" "));

  return finalizeFormatterSections(extractedContent, [
    {
      content:
        paragraphs.length > 0
          ? paragraphs.join("\n\n")
          : "Details were not provided in the original input.",
      items: allItems,
    },
  ]);
}

function toTitleCaseHeading(phrase: string): string {
  const minor = new Set(["a", "an", "the", "and", "or", "for", "of", "in", "on", "at", "to", "with"]);
  const words = phrase.trim().split(/\s+/);
  return words
    .map((word, idx) => {
      // Handle hyphenated words like "two-day" -> "Two-Day"
      if (word.includes("-")) {
        return word
          .split("-")
          .map((part) => capitalizeFirst(part.toLowerCase()))
          .join("-");
      }
      const lower = word.toLowerCase();
      if (idx > 0 && idx < words.length - 1 && minor.has(lower)) {
        return lower;
      }
      return capitalizeFirst(lower);
    })
    .join(" ");
}

function parseChecklistHeadingAndContext(sentence: string): {
  heading?: string;
  contextLine: string;
} {
  const clean = stripTrailingPunct(sentence);

  // Pattern 1: "I am leaving early tomorrow for a two-day college workshop."
  const tripOrEventMatch = clean.match(
    /^(?:i\s+am|i'm|we\s+are|we're)\s+((?:leaving|going|heading|traveling|travelling|flying|attending|visiting|preparing)\b.+?)\s+for\s+(?:a|an|the|my|our)?\s*([^.!?]+)$/i
  );
  if (tripOrEventMatch) {
    const timingOrActionContext = capitalizeFirst(tripOrEventMatch[1].trim());
    const purposePhrase = tripOrEventMatch[2].trim();
    return {
      heading: toTitleCaseHeading(purposePhrase),
      contextLine: ensurePeriod(timingOrActionContext),
    };
  }

  // Pattern 2: "I have a meeting tomorrow at 10 AM" / "We have a hackathon this weekend"
  const eventMatch = clean.match(
    /^(?:i\s+have|i've\s+got|we\s+have|there\s+is)\s+(?:a|an|the)?\s*([^,]+?)\s+((?:tomorrow|today|tonight|on\s+\w+|at\s+\d+[^.!?]*|this\s+\w+|next\s+\w+).*)$/i
  );
  if (eventMatch) {
    return {
      heading: toTitleCaseHeading(eventMatch[1].trim()),
      contextLine: ensurePeriod(capitalizeFirst(eventMatch[2].trim())),
    };
  }

  return {
    contextLine: ensurePeriod(clean),
  };
}

function formatChecklistSingleInline(task: ExtractedItem): string {
  if (!task.sharedContext) {
    return `☐ ${ensurePeriod(task.normalizedText)}`;
  }
  const trimmed = task.text.trim();
  const actionBody = /^[I]\b/.test(trimmed)
    ? trimmed
    : trimmed.charAt(0).toLowerCase() + trimmed.slice(1);
  return `☐ ${ensurePeriod(`${task.sharedContext}, ${actionBody}`)}`;
}

export function formatChecklist(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
  checklistCount: number;
} {
  // Group extracted Action & ListItem entries by source sentence index while preserving exact intra-sentence order
  const tasksBySentence = new Map<number, ExtractedItem[]>();
  const combinedTasks = [...extractedContent.actions, ...extractedContent.listItems].sort(
    (a, b) => a.sourceSentenceIndex - b.sourceSentenceIndex || (a.order ?? 0) - (b.order ?? 0)
  );

  for (const task of combinedTasks) {
    const list = tasksBySentence.get(task.sourceSentenceIndex) ?? [];
    list.push(task);
    tasksBySentence.set(task.sourceSentenceIndex, list);
  }

  const sections: FormattedSection[] = [];
  let totalTaskCount = 0;

  const flushTaskBuffer = (taskBuffer: ExtractedItem[]) => {
    if (taskBuffer.length === 0) return;

    // Partition consecutive tasks by sharedContext (if a sharedContext applies to >=2 tasks, promote it to a single heading)
    let cursor = 0;
    while (cursor < taskBuffer.length) {
      const currentCtx = taskBuffer[cursor].sharedContext;
      let runEnd = cursor + 1;
      while (
        runEnd < taskBuffer.length &&
        (taskBuffer[runEnd].sharedContext || "").toLowerCase() === (currentCtx || "").toLowerCase()
      ) {
        runEnd++;
      }

      const run = taskBuffer.slice(cursor, runEnd);
      if (currentCtx && run.length >= 2) {
        const items: OutputItem[] = run.map((t) => ({
          outputText: `☐ ${ensurePeriod(t.normalizedText)}`,
          sourceSentenceIndexes: [t.sourceSentenceIndex],
        }));
        sections.push({
          heading: currentCtx,
          content: items.map((i) => i.outputText).join("\n"),
          items,
        });
      } else {
        // Merge single-item or ungrouped tasks into the preceding unheaded section if contiguous
        const items: OutputItem[] = run.map((t) => ({
          outputText: formatChecklistSingleInline(t),
          sourceSentenceIndexes: [t.sourceSentenceIndex],
        }));
        const prev = sections[sections.length - 1];
        if (prev && !prev.heading && prev.items && prev.items[0]?.outputText.startsWith("☐")) {
          prev.items.push(...items);
          prev.content = prev.items.map((i) => i.outputText).join("\n");
        } else {
          sections.push({
            content: items.map((i) => i.outputText).join("\n"),
            items,
          });
        }
      }

      totalTaskCount += run.length;
      cursor = runEnd;
    }
  };

  let pendingTasks: ExtractedItem[] = [];

  for (const fact of extractedContent.facts) {
    const idx = fact.sourceSentenceIndex;
    const sentenceTasks = tasksBySentence.get(idx);

    if (sentenceTasks && sentenceTasks.length > 0) {
      pendingTasks.push(...sentenceTasks);
    } else {
      flushTaskBuffer(pendingTasks);
      pendingTasks = [];

      // Classify non-action sentence as Heading + Context/Detail derived directly from the original input
      const parsed = parseChecklistHeadingAndContext(fact.text);
      sections.push({
        heading: parsed.heading,
        content: parsed.contextLine,
        items: [
          {
            outputText: parsed.contextLine,
            sourceSentenceIndexes: [idx],
          },
        ],
      });
    }
  }

  flushTaskBuffer(pendingTasks);

  if (sections.length === 0) {
    sections.push({
      content: "Details were not provided in the original input.",
    });
  }

  const finalized = finalizeFormatterSections(extractedContent, sections);
  const bodyPlain = finalized.sections
    .map((sec) => (sec.heading ? `${sec.heading}\n${sec.content}` : sec.content))
    .join("\n\n");
  const plainOutput = totalTaskCount > 0 ? `Checklist\n\n${bodyPlain}` : bodyPlain;

  return {
    sections: finalized.sections,
    plainOutput,
    checklistCount: totalTaskCount,
  };
}

export function formatEmail(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const recipientMatch = extractedContent.originalText.match(
    /\b(?:email|send\s+(?:an\s+)?email\s+to|write\s+to|to)\s+((?:Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)?\s*[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\b/
  );
  const bodyItems = extractedContent.facts.map((f) =>
    makeSentenceItem(extractedContent, f.sourceSentenceIndex)
  );

  const sections: FormattedSection[] = [
    {
      heading: "Recipient",
      content: recipientMatch
        ? recipientMatch[1].trim()
        : "Details were not provided in the original input.",
    },
    {
      heading: "Subject",
      content: "Details were not provided in the original input.",
    },
  ];

  if (extractedContent.deadlines.length > 0) {
    sections.push({
      heading: "Deadlines & Dates",
      content: extractedContent.deadlines.map((d) => d.text).join("; "),
      items: extractedContent.deadlines.map((d) => ({
        outputText: d.text,
        sourceSentenceIndexes: [d.sourceSentenceIndex],
      })),
    });
  }

  sections.push({
    heading: "Message",
    content: `Hello,\n\n${bodyItems.map((i) => i.outputText).join(" ")}\n\nSincerely,\n[Your Name]`,
    items: bodyItems,
  });

  return finalizeFormatterSections(extractedContent, sections);
}

export function formatNotes(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const noteItems = extractedContent.facts.map((f) => ({
    outputText: `• ${ensurePeriod(f.text)}`,
    sourceSentenceIndexes: [f.sourceSentenceIndex],
  }));

  const sections: FormattedSection[] = [
    {
      heading: "Original Points & Notes",
      content: noteItems.map((i) => i.outputText).join("\n"),
      items: noteItems,
    },
  ];

  if (extractedContent.deadlines.length > 0 || extractedContent.dates.length > 0) {
    const dateItems = [...extractedContent.deadlines, ...extractedContent.dates];
    sections.push({
      heading: "Dates & Deadlines",
      content: Array.from(new Set(dateItems.map((d) => `• ${d.text}`))).join("\n"),
      items: dateItems.map((d) => ({
        outputText: d.text,
        sourceSentenceIndexes: [d.sourceSentenceIndex],
      })),
    });
  }

  if (extractedContent.technologies.length > 0) {
    sections.push({
      heading: "Technologies & Tools",
      content: Array.from(new Set(extractedContent.technologies.map((t) => t.text))).join(", "),
      items: extractedContent.technologies.map((t) => ({
        outputText: t.text,
        sourceSentenceIndexes: [t.sourceSentenceIndex],
      })),
    });
  }

  return finalizeFormatterSections(extractedContent, sections);
}

export function formatProjectSummary(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const problemItems: OutputItem[] = [];
  const userItems: OutputItem[] = [];
  const solutionItems: OutputItem[] = [];
  const statusItems: OutputItem[] = [];
  const resultItems: OutputItem[] = [];

  for (const fact of extractedContent.facts) {
    const cls = classifyFactIndex(fact);
    if (cls.isUsers) {
      userItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    }
    if (cls.isUncertainOrPlan) {
      statusItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isProblem) {
      problemItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else if (cls.isResult) {
      resultItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    } else {
      solutionItems.push(makeSentenceItem(extractedContent, fact.sourceSentenceIndex));
    }
  }

  const projectNames = Array.from(new Set(extractedContent.names.map((n) => n.text)));
  const techList = Array.from(new Set(extractedContent.technologies.map((t) => t.text)));

  const sections: FormattedSection[] = [
    {
      heading: "Project name",
      content:
        projectNames.length > 0
          ? projectNames[0]
          : "Details were not provided in the original input.",
      items:
        projectNames.length > 0
          ? [{ outputText: projectNames[0], sourceSentenceIndexes: [extractedContent.names[0].sourceSentenceIndex] }]
          : [],
    },
    {
      heading: "Problem",
      content:
        problemItems.length > 0
          ? problemItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: problemItems,
    },
    {
      heading: "Target users",
      content:
        userItems.length > 0
          ? userItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: userItems,
    },
    {
      heading: "Solution & main features",
      content:
        solutionItems.length > 0
          ? solutionItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: solutionItems,
    },
    {
      heading: "Technologies",
      content:
        techList.length > 0
          ? techList.join(", ")
          : "Details were not provided in the original input.",
      items: extractedContent.technologies.map((t) => ({
        outputText: t.text,
        sourceSentenceIndexes: [t.sourceSentenceIndex],
      })),
    },
    {
      heading: "Current status & limitations",
      content:
        statusItems.length > 0
          ? statusItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: statusItems,
    },
    {
      heading: "Results",
      content:
        resultItems.length > 0
          ? resultItems.map((i) => i.outputText).join(" ")
          : "Details were not provided in the original input.",
      items: resultItems,
    },
  ];

  return finalizeFormatterSections(extractedContent, sections);
}

export function formatPresentationOutline(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const titleItems: OutputItem[] = [];
  const problemItems: OutputItem[] = [];
  const solutionItems: OutputItem[] = [];
  const userItems: OutputItem[] = [];
  const nextStepsItems: OutputItem[] = [];

  for (const fact of extractedContent.facts) {
    const cls = classifyFactIndex(fact);
    const bulletItem: OutputItem = {
      outputText: `• ${ensurePeriod(fact.text)}`,
      sourceSentenceIndexes: [fact.sourceSentenceIndex],
    };
    if (cls.isUncertainOrPlan) {
      nextStepsItems.push(bulletItem);
    } else if (cls.isProblem) {
      problemItems.push(bulletItem);
    } else if (cls.isBuiltCompleted) {
      titleItems.push(bulletItem);
    } else {
      solutionItems.push(bulletItem);
    }
    if (cls.isUsers) {
      userItems.push(bulletItem);
    }
  }

  const sections: FormattedSection[] = [
    {
      heading: "Slide 1: Title & Overview",
      content:
        titleItems.length > 0
          ? titleItems.map((i) => i.outputText).join("\n")
          : "Details were not provided in the original input.",
      items: titleItems,
    },
    {
      heading: "Slide 2: Problem & Existing Situation",
      content:
        problemItems.length > 0
          ? problemItems.map((i) => i.outputText).join("\n")
          : "Details were not provided in the original input.",
      items: problemItems,
    },
    {
      heading: "Slide 3: Proposed Solution, Features & How It Works",
      content:
        solutionItems.length > 0
          ? solutionItems.map((i) => i.outputText).join("\n")
          : "Details were not provided in the original input.",
      items: solutionItems,
    },
  ];

  if (userItems.length > 0) {
    sections.push({
      heading: "Slide 4: Users",
      content: userItems.map((i) => i.outputText).join("\n"),
      items: userItems,
    });
  }

  if (nextStepsItems.length > 0) {
    sections.push({
      heading: `Slide ${sections.length + 1}: Limitations, Status & Next Steps`,
      content: nextStepsItems.map((i) => i.outputText).join("\n"),
      items: nextStepsItems,
    });
  }

  return finalizeFormatterSections(extractedContent, sections);
}

function formatCaseStudy(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  return formatProjectSummary(extractedContent);
}

function formatCoverLetter(extractedContent: ExtractedContent): {
  sections: FormattedSection[];
  plainOutput: string;
} {
  const items = extractedContent.facts.map((f) =>
    makeSentenceItem(extractedContent, f.sourceSentenceIndex)
  );
  return finalizeFormatterSections(extractedContent, [
    {
      heading: "Application Paragraph",
      content: items.map((i) => i.outputText).join(" "),
      items,
    },
  ]);
}

function isTokenInOutput(token: string, outputLower: string): boolean {
  const lower = token.toLowerCase().trim();
  if (!lower) return true;
  if (outputLower.includes(lower)) return true;
  if (NUMBER_WORDS[lower] && outputLower.includes(NUMBER_WORDS[lower])) return true;
  if (DIGIT_TO_WORD[lower] && outputLower.includes(DIGIT_TO_WORD[lower])) return true;

  // Check digit-converted quantity ("two shirts" <-> "2 shirts")
  const converted = replaceLeadingNumberWord(lower);
  if (outputLower.includes(converted)) return true;

  // Handle plural/singular forms cleanly (e.g., photos -> photo, copies -> copy, boxes -> box)
  if (lower.endsWith("ies") && lower.length > 4) {
    if (outputLower.includes(`${lower.slice(0, -3)}y`)) return true;
  }
  if (lower.endsWith("es") && lower.length > 4) {
    if (outputLower.includes(lower.slice(0, -2))) return true;
  }

  const stem = lower.length > 5 ? lower.slice(0, -1) : lower;
  if (stem.length >= 4 && outputLower.includes(stem)) return true;

  return false;
}

function isWordGroundedInOriginal(word: string, originalLower: string): boolean {
  const lower = word.toLowerCase().trim();
  if (!lower) return true;
  if (originalLower.includes(lower)) return true;

  // Handle singular/plural variations from legitimate list expansion (e.g., "photo" <- "photos", "copy" <- "copies")
  const pluralCandidates = [
    `${lower}s`,
    `${lower}es`,
    lower.endsWith("y") ? `${lower.slice(0, -1)}ies` : "",
  ].filter(Boolean);
  if (pluralCandidates.some((p) => originalLower.includes(p))) return true;

  if (NUMBER_WORDS[lower] && originalLower.includes(NUMBER_WORDS[lower])) return true;
  if (DIGIT_TO_WORD[lower] && originalLower.includes(DIGIT_TO_WORD[lower])) return true;

  return false;
}

/**
 * Step 4 Validation Gate:
 * Compares formattedOutput against originalText and extractedContent to verify 100% preservation
 * and detect any unsupported/invented claims.
 */
export function validatePreservation(
  originalText: string,
  extractedContent: ExtractedContent,
  formattedOutput: string,
  formatId?: FlowPathFormatId,
  sections?: FormattedSection[]
): ValidationResult {
  const outputLower = formattedOutput.toLowerCase();
  const originalLower = originalText.toLowerCase();
  const missingSet = new Set<string>();
  const unsupportedDetails: string[] = [];
  const warnings: string[] = [];

  const checkList = (items: ExtractedItem[]) => {
    for (const item of items) {
      if (
        !isTokenInOutput(item.text, outputLower) &&
        !isTokenInOutput(item.normalizedText, outputLower)
      ) {
        missingSet.add(item.text);
      }
      if (item.sharedContext && !isTokenInOutput(item.sharedContext, outputLower)) {
        missingSet.add(item.sharedContext);
      }
    }
  };

  checkList(extractedContent.names);
  checkList(extractedContent.quantities);
  checkList(extractedContent.dates);
  checkList(extractedContent.deadlines);
  checkList(extractedContent.technologies);
  checkList(extractedContent.links);
  checkList(extractedContent.conditions);
  checkList(extractedContent.listItems);
  checkList(extractedContent.actions);

  // Check uncertainty preservation
  for (const unc of extractedContent.uncertaintyStatements) {
    const cues =
      unc.text.match(
        /\b(planned|plan|wanted|not completed|not yet complete|incomplete|may|might|prototype|yet)\b/gi
      ) || [];
    for (const cue of cues) {
      if (!outputLower.includes(cue.toLowerCase())) {
        missingSet.add(cue);
        warnings.push(`Uncertainty wording "${cue}" was altered or omitted.`);
      }
    }
  }

  // Check meaningful content words from originalText
  const rawTokens = originalText
    .replace(/https?:\/\/\S+|www\.\S+/gi, " ")
    .split(/[\s,.;:!?()"'“”‘’/]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3 && !STOPWORDS.has(w.toLowerCase()));

  for (const tok of rawTokens) {
    if (!isTokenInOutput(tok, outputLower)) {
      missingSet.add(tok);
    }
  }

  // Strict Checklist Checks:
  // 1) No unsupported words/headings outside originalText
  // 2) Shared context displayed only once as a heading (never duplicated onto individual items under it)
  if (formatId === "checklist") {
    const bodyForCheck = formattedOutput.replace(/^Checklist\s*\n+/i, "");
    const outputTokens = bodyForCheck
      .replace(/https?:\/\/\S+|www\.\S+/gi, " ")
      .replace(/☐/g, " ")
      .split(/[\s,.;:!?()"'“”‘’/]+/)
      .map((w) => w.trim())
      .filter((w) => w.length >= 3 && !STOPWORDS.has(w.toLowerCase()));

    for (const outTok of outputTokens) {
      if (!isWordGroundedInOriginal(outTok, originalLower)) {
        unsupportedDetails.push(`Unsupported word "${outTok}" was not in the original input.`);
      }
    }

    if (sections) {
      for (const sec of sections) {
        if (sec.heading && sec.items && sec.items.length >= 2) {
          const headingLower = sec.heading.toLowerCase();
          const repeatedInside = sec.items.some((item) =>
            item.outputText.toLowerCase().includes(headingLower)
          );
          if (repeatedInside) {
            unsupportedDetails.push(
              `Shared context "${sec.heading}" was repeated inside items below its heading.`
            );
          }
        }
      }
    }
  }

  // Check for unsupported / hallucinated phrases not present in originalText
  const forbiddenPromo = [
    "excited to announce",
    "i am proud to share",
    "proud to announce",
    "game-changer",
    "revolutionary",
  ];
  for (const promo of forbiddenPromo) {
    if (outputLower.includes(promo) && !originalLower.includes(promo)) {
      unsupportedDetails.push(`Promotional claim "${promo}" was added.`);
    }
  }

  // Check for hallucinated percentages/metrics
  const outputPercents = formattedOutput.match(/\b\d+(?:\.\d+)?%/g) || [];
  for (const pct of outputPercents) {
    if (!originalText.includes(pct)) {
      unsupportedDetails.push(`Metric "${pct}" was not in the original text.`);
    }
  }

  // Check if uncertain "planned to build" was falsely promoted to "Built"
  if (
    /\bplanned to build\b/i.test(originalLower) &&
    /(?:^|\n|[•☐]\s*)built\b/i.test(formattedOutput)
  ) {
    unsupportedDetails.push(`Converted "planned to build" into completed "Built".`);
  }

  if (missingSet.size > 0) {
    warnings.push("One or more details from the original text were not matched in the output.");
  }

  const missingDetails = Array.from(missingSet);
  const valid = missingDetails.length === 0 && unsupportedDetails.length === 0;

  return {
    valid,
    missingDetails,
    unsupportedDetails,
    warnings,
  };
}

/**
 * Safe Fallback Layout:
 * Keeps every original sentence verbatim, labels each "Original detail", adds clear headings,
 * and never rewrites uncertain sentences.
 */
export function buildSafeFallback(
  extractedContent: ExtractedContent,
  formatLabel: string
): { sections: FormattedSection[]; plainOutput: string } {
  const items: OutputItem[] = extractedContent.sentences.map((sentence, idx) => ({
    outputText: `Original detail: ${ensurePeriod(sentence)}`,
    sourceSentenceIndexes: [idx],
  }));

  const sections: FormattedSection[] = [
    {
      heading: `${formatLabel} (Safe Preserved Layout — Manual Review Recommended)`,
      content: items.map((i) => i.outputText).join("\n"),
      items,
    },
  ];

  return {
    sections,
    plainOutput: sections.map((s) => `${s.heading}\n${s.content}`).join("\n\n"),
  };
}

export function formatCapturedThought(
  extractedContent: ExtractedContent,
  formatId: FlowPathFormatId
): { sections: FormattedSection[]; plainOutput: string; checklistCount?: number } {
  switch (formatId) {
    case "resume":
      return formatResume(extractedContent);
    case "github-readme":
      return formatGithubReadme(extractedContent);
    case "interview":
      return formatInterview(extractedContent);
    case "linkedin":
      return formatLinkedIn(extractedContent);
    case "checklist":
      return formatChecklist(extractedContent);
    case "email":
      return formatEmail(extractedContent);
    case "notes":
      return formatNotes(extractedContent);
    case "project-summary":
      return formatProjectSummary(extractedContent);
    case "presentation-outline":
      return formatPresentationOutline(extractedContent);
    case "case-study":
      return formatCaseStudy(extractedContent);
    case "cover-letter":
      return formatCoverLetter(extractedContent);
  }
}

/**
 * Full 6-Step Deterministic Pipeline:
 * 1. Preserve originalText unchanged
 * 2. Detect & separate FlowPath command
 * 3. Extract structured facts (ExtractedContent)
 * 4. Format deterministically using source-referenced templates
 * 5. Validate preservation & hallucination checks
 * 6. Attach Safe Fallback + Debug Trace
 */
export function parseFlowPathSpeech(rawInput: string): ParseOutcome {
  const cmd = extractFlowPathCommand(rawInput);

  if (!rawInput.trim()) {
    return {
      status: "empty_thought",
      capturedThought: "",
      message: "Please end your idea with a command such as ‘FlowPath into a résumé bullet.’",
    };
  }

  if (!cmd.command) {
    return {
      status: "missing_command",
      capturedThought: cmd.contentText,
      message: "Please end your idea with a command such as ‘FlowPath into a résumé bullet.’",
    };
  }

  if (!cmd.contentText) {
    return {
      status: "empty_thought",
      capturedThought: "",
      message:
        "I heard the FlowPath command, but I need your original idea before or after it. Describe what you need, then add a command such as ‘FlowPath into a résumé bullet.’",
    };
  }

  if (!cmd.format) {
    return {
      status: "ambiguous_format",
      capturedThought: cmd.contentText,
      message: "Please end your idea with a command such as ‘FlowPath into a résumé bullet.’",
    };
  }

  const formatLabel = FORMAT_LABELS[cmd.format];
  const extractedContent = extractStructuredContent(cmd.contentText);
  const formatted = formatCapturedThought(extractedContent, cmd.format);
  const validation = validatePreservation(
    cmd.contentText,
    extractedContent,
    formatted.plainOutput,
    cmd.format,
    formatted.sections
  );
  const safeFallback = buildSafeFallback(extractedContent, formatLabel);

  const keyDetailsCount =
    extractedContent.names.length +
    extractedContent.quantities.length +
    extractedContent.dates.length +
    extractedContent.deadlines.length +
    extractedContent.technologies.length +
    extractedContent.conditions.length +
    extractedContent.listItems.length +
    extractedContent.actions.length;

  const validationMessage =
    cmd.format === "checklist"
      ? `${formatted.checklistCount ?? 0} checklist item${formatted.checklistCount === 1 ? "" : "s"} detected.`
      : `Original details preserved: ${Math.max(keyDetailsCount, extractedContent.sentences.length)} key details detected.`;

  const debug: DebugTrace = {
    originalInput: cmd.originalText,
    detectedCommand: cmd.command,
    detectedFormat: cmd.format,
    contentWithoutCommand: cmd.contentText,
    extractedContent,
    validation,
  };

  const result: FlowPathResult = {
    capturedThought: cmd.contentText,
    detectedCommand: cmd.command,
    formatId: cmd.format,
    formatLabel,
    plainOutput: formatted.plainOutput,
    sections: formatted.sections,
    safeFallbackPlainOutput: safeFallback.plainOutput,
    safeFallbackSections: safeFallback.sections,
    keyDetailsCount,
    checklistCount: formatted.checklistCount,
    validationMessage,
    validation,
    debug,
  };

  return {
    status: "ok",
    result,
  };
}
