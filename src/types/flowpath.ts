export type AppScreen = "opening" | "showcase" | "instructions" | "dashboard" | "analyzing" | "result";

export type FlowPathFormatId =
  | "resume"
  | "github-readme"
  | "interview"
  | "linkedin"
  | "checklist"
  | "email"
  | "notes"
  | "project-summary"
  | "presentation-outline"
  | "case-study"
  | "cover-letter";

export interface FormatDefinition {
  id: FlowPathFormatId;
  label: string;
  exampleCommand: string;
  tier: "primary" | "more";
}

export interface ExtractedCommandResult {
  originalText: string;
  contentText: string;
  format: FlowPathFormatId | null;
  command: string;
  confidence: number;
}

export type ExtractedItemType =
  | "fact"
  | "action"
  | "listItem"
  | "quantity"
  | "date"
  | "deadline"
  | "name"
  | "technology"
  | "link"
  | "condition"
  | "sequenceStep"
  | "uncertainty";

export interface ExtractedItem {
  text: string;
  normalizedText: string;
  sourceSentence: string;
  sourceSentenceIndex: number;
  order?: number;
  sharedContext?: string;
  type: ExtractedItemType;
  confidence: number;
}

export interface ExtractedContent {
  sentences: string[];
  facts: ExtractedItem[];
  actions: ExtractedItem[];
  listItems: ExtractedItem[];
  quantities: ExtractedItem[];
  dates: ExtractedItem[];
  deadlines: ExtractedItem[];
  names: ExtractedItem[];
  technologies: ExtractedItem[];
  links: ExtractedItem[];
  conditions: ExtractedItem[];
  sequenceSteps: ExtractedItem[];
  uncertaintyStatements: ExtractedItem[];
  originalText: string;
}

export interface OutputItem {
  outputText: string;
  sourceSentenceIndexes: number[];
}

export interface FormattedSection {
  heading?: string;
  content: string;
  items?: OutputItem[];
}

export interface ValidationResult {
  valid: boolean;
  missingDetails: string[];
  unsupportedDetails: string[];
  warnings: string[];
}

export interface DebugTrace {
  originalInput: string;
  detectedCommand: string;
  detectedFormat: string;
  contentWithoutCommand: string;
  extractedContent: ExtractedContent;
  validation: ValidationResult;
}

export interface FlowPathResult {
  capturedThought: string;
  detectedCommand: string;
  formatId: FlowPathFormatId;
  formatLabel: string;
  plainOutput: string;
  sections: FormattedSection[];
  safeFallbackPlainOutput: string;
  safeFallbackSections: FormattedSection[];
  keyDetailsCount: number;
  checklistCount?: number;
  validationMessage: string;
  validation: ValidationResult;
  debug: DebugTrace;
}

export type ParseOutcome =
  | {
      status: "ok";
      result: FlowPathResult;
    }
  | {
      status: "missing_command" | "ambiguous_format" | "empty_thought";
      capturedThought: string;
      message: string;
    };
