import {
  AlertTriangle,
  ArrowLeft,
  Bug,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Mic,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { FlowPathResult } from "../types/flowpath";
import { FlowPathLeafMark } from "./FlowPathArtwork";
import { GlowClickButton, Tilt3DCard } from "./Interactive3D";

interface ResultScreenProps {
  result: FlowPathResult;
  onSpeakAnother: () => void;
  onStartAgain: () => void;
  onBackToInstructions: () => void;
}

export function ResultScreen({
  result,
  onSpeakAnother,
  onStartAgain,
  onBackToInstructions,
}: ResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const [useSafeOutput, setUseSafeOutput] = useState(false);
  const [showDebugPanel, setShowDebugPanel] = useState(false);

  const isDevMode = import.meta.env.DEV;
  const activeSections = useSafeOutput ? result.safeFallbackSections : result.sections;
  const activePlainOutput = useSafeOutput ? result.safeFallbackPlainOutput : result.plainOutput;

  const handleCopyOutput = async () => {
    try {
      await navigator.clipboard.writeText(activePlainOutput);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const helper = document.createElement("textarea");
      helper.value = activePlainOutput;
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      document.body.removeChild(helper);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Minimal Header */}
      <header className="w-full max-w-5xl mx-auto px-6 pt-6 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <FlowPathLeafMark className="w-6 h-6" />
          <div>
            <span className="font-serif-display text-xl font-semibold text-[#2F1B12] block leading-none">
              FlowPath
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8A6A58]">
              Ideas to action
            </span>
          </div>
        </div>

        <GlowClickButton
          onClick={onBackToInstructions}
          variant="ceramic"
          className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to instructions
        </GlowClickButton>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-6 py-8 sm:py-10 perspective-stage">
        <motion.div
          initial={{ opacity: 0, y: 16, rotateX: 6 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          {/* Side-by-Side Comparison Header: Original Input + Requested Format */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Original User Input (Always Visible) */}
            <Tilt3DCard maxTilt={5} className="md:col-span-7 h-full">
              <section className="paper-card rounded-[26px] p-6 space-y-3 h-full">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#9C3B20]">
                  Original input (unchanged)
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#2F1B12] whitespace-pre-wrap">
                  {result.capturedThought}
                </p>
              </section>
            </Tilt3DCard>

            {/* Requested Format */}
            <Tilt3DCard maxTilt={5} className="md:col-span-5 h-full">
              <section className="paper-card rounded-[26px] p-6 flex flex-col justify-between space-y-4 h-full">
                <div className="space-y-2">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-[#8A6A58]">
                    Your requested format
                  </h2>
                  <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2F1B12]">
                    {result.formatLabel}
                  </div>
                </div>
                <div className="rounded-2xl bg-[#F7E8DA] border border-[#E5C8B0] px-3.5 py-2.5 text-xs text-[#6B4E3F]">
                  Detected command:{" "}
                  <span className="font-medium text-[#2F1B12]">“{result.detectedCommand}”</span>
                </div>
              </section>
            </Tilt3DCard>
          </div>

          {/* Formatted Output Card + Preservation Validation */}
          <Tilt3DCard maxTilt={3}>
            <section className="paper-card rounded-[26px] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-[#EBD8C7] pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#2F1B12]">
                      {useSafeOutput
                        ? "Safe preserved layout"
                        : result.formatId === "checklist"
                          ? "Checklist"
                          : "Formatted output"}
                    </h2>
                    {result.validation.valid && !useSafeOutput && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE4D6] px-2.5 py-0.5 text-[11px] font-semibold text-[#5A3929]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#B5492B]" aria-hidden="true" />
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#6B4E3F]">{result.validationMessage}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
                  {(!result.validation.valid || useSafeOutput) && (
                    <GlowClickButton
                      onClick={() => setUseSafeOutput((prev) => !prev)}
                      variant="ceramic"
                      className="rounded-full px-4 py-2 text-xs sm:text-sm font-semibold"
                    >
                      {useSafeOutput ? "View formatted output" : "Use safe output"}
                    </GlowClickButton>
                  )}

                  <GlowClickButton
                    onClick={handleCopyOutput}
                    variant="primary"
                    className="rounded-full px-5 py-2.5 text-sm font-semibold"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        Copy output
                      </>
                    )}
                  </GlowClickButton>
                </div>
              </div>

              {/* Validation Failure Warning + Missing Details + Safe Fallback Prompt */}
              {!result.validation.valid && (
                <div
                  role="alert"
                  className="rounded-2xl bg-[#FBEAE0] border border-[#D96846]/50 p-4 space-y-2 text-xs sm:text-sm text-[#8F351C]"
                >
                  <div className="flex items-start gap-2 font-semibold">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Some details could not be formatted safely. The original content has been preserved.
                    </span>
                  </div>
                  {result.validation.missingDetails.length > 0 && (
                    <p className="text-xs text-[#6B3222]">
                      Missing details: {result.validation.missingDetails.join(", ")}
                    </p>
                  )}
                  {result.validation.unsupportedDetails.length > 0 && (
                    <p className="text-xs text-[#6B3222]">
                      Unsupported details: {result.validation.unsupportedDetails.join(" | ")}
                    </p>
                  )}
                </div>
              )}

              {useSafeOutput && (
                <div className="rounded-2xl bg-[#FAF0E4] border border-[#E5C8B0] px-4 py-2.5 text-xs font-medium text-[#6B4E3F]">
                  Manual review recommended — every original sentence is preserved verbatim below.
                </div>
              )}

              <div className="space-y-5">
                {activeSections.map((section, idx) => (
                  <div key={idx} className="space-y-1.5">
                    {section.heading && (
                      <h3 className="text-sm font-semibold text-[#9C3B20]">{section.heading}</h3>
                    )}
                    <div className="text-base leading-relaxed text-[#2F1B12] whitespace-pre-wrap">
                      {section.content}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Tilt3DCard>

          {/* Truth & Prototype Disclaimers */}
          <div className="space-y-1 text-center pt-1">
            <p className="text-xs sm:text-sm font-medium text-[#6B4E3F]">
              Change the structure, not the meaning. FlowPath changes the format, not your facts. Review the draft before using it.
            </p>
            <p className="text-xs text-[#9A7B6A]">
              Concept prototype — not an official Wispr Flow feature.
            </p>
          </div>

          {/* Result Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <GlowClickButton
              onClick={onSpeakAnother}
              variant="ceramic"
              className="w-full sm:w-auto rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Mic className="h-4 w-4 text-[#B5492B]" aria-hidden="true" />
              Speak another idea
            </GlowClickButton>

            <GlowClickButton
              onClick={onStartAgain}
              variant="ceramic"
              className="w-full sm:w-auto rounded-full px-6 py-3 text-sm font-medium text-[#6B4E3F]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Start again
            </GlowClickButton>
          </div>

          {/* Development-Only Debug Panel */}
          {isDevMode && (
            <section className="pt-4 pb-6">
              <div className="paper-card-soft rounded-2xl p-4 sm:p-5 space-y-3">
                <button
                  type="button"
                  onClick={() => setShowDebugPanel((prev) => !prev)}
                  className="w-full flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#6B4E3F] hover:text-[#2F1B12] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Bug className="h-3.5 w-3.5 text-[#B5492B]" aria-hidden="true" />
                    Development Debug Trace
                  </span>
                  {showDebugPanel ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>

                {showDebugPanel && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#E5CEBA] text-xs text-[#4D2E20]">
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">Original input:</span>
                      <p className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE] break-words">
                        {result.debug.originalInput}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">Content without command:</span>
                      <p className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE] break-words">
                        {result.debug.contentWithoutCommand}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">
                        Detected command & format:
                      </span>
                      <p className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE]">
                        Command: “{result.debug.detectedCommand}” | Format: {result.debug.detectedFormat}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">Validation result:</span>
                      <p className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE]">
                        valid={String(result.debug.validation.valid)} | missing=
                        {JSON.stringify(result.debug.validation.missingDetails)} | unsupported=
                        {JSON.stringify(result.debug.validation.unsupportedDetails)}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">Extracted sentences:</span>
                      <pre className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE] overflow-x-auto whitespace-pre-wrap">
                        {JSON.stringify(result.debug.extractedContent.sentences, null, 2)}
                      </pre>
                    </div>
                    <div className="space-y-1">
                      <span className="font-semibold text-[#9C3B20]">
                        Extracted list items, quantities & dates:
                      </span>
                      <pre className="bg-[#FFFDF9] rounded-lg p-2.5 border border-[#E7D1BE] overflow-x-auto whitespace-pre-wrap">
                        {JSON.stringify(
                          {
                            listItems: result.debug.extractedContent.listItems.map(
                              (i) => `${i.text} -> ${i.normalizedText} (${i.confidence})`
                            ),
                            quantities: result.debug.extractedContent.quantities.map(
                              (q) => `${q.text} -> ${q.normalizedText}`
                            ),
                            dates: [
                              ...result.debug.extractedContent.dates.map((d) => d.text),
                              ...result.debug.extractedContent.deadlines.map((d) => d.text),
                            ],
                          },
                          null,
                          2
                        )}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            </section>
          )}
        </motion.div>
      </main>
    </div>
  );
}
