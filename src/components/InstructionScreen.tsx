import { ArrowLeft, ArrowRight, ChevronRight, Mic } from "lucide-react";
import { motion } from "motion/react";
import { FLOWPATH_FORMATS } from "../utils/flowpathEngine";
import { CurledChecklistArtwork, FlowPathWaveEmblem } from "./FlowPathArtwork";
import { GlowClickButton, Tilt3DCard } from "./Interactive3D";

interface InstructionScreenProps {
  onStartSpeaking: () => void;
  onBack: () => void;
}

export function InstructionScreen({ onStartSpeaking, onBack }: InstructionScreenProps) {
  const primaryFormats = FLOWPATH_FORMATS.filter((f) => f.tier === "primary");
  const moreFormats = FLOWPATH_FORMATS.filter((f) => f.tier === "more");

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Subtle Top Back Link */}
      <div className="w-full max-w-6xl mx-auto px-6 pt-5 flex items-center justify-between">
        <GlowClickButton
          onClick={onBack}
          variant="ceramic"
          className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back
        </GlowClickButton>
        <span className="text-xs font-medium tracking-[0.14em] uppercase text-[#8A6A58]">
          Guided overview
        </span>
      </div>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 pt-2 pb-12 flex flex-col items-center justify-center perspective-stage">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full space-y-10"
        >
          {/* Center Hero Matching Reference Image 1 */}
          <div className="text-center max-w-2xl mx-auto flex flex-col items-center">
            <FlowPathWaveEmblem size="md" animate={false} />
            <h1
              className="mt-2 font-serif-display text-4xl sm:text-5xl font-semibold tracking-tight text-[#2F1B12] italic"
              style={{ textShadow: "0 10px 24px rgba(181, 73, 43, 0.12)" }}
            >
              FlowPath
            </h1>
            <p className="mt-2 text-base sm:text-lg font-medium text-[#4D2E20]">
              Turn your ideas into different formats.
            </p>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#6B4E3F] max-w-xl">
              You can speak about your project, experience, or idea without stopping to organize
              every sentence. When you finish, tell FlowPath what format you want.
            </p>
          </div>

          {/* Three Interactive 3D Tilted Ceramic-Paper Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-5 items-center max-w-5xl mx-auto pt-2">
            {/* Card 1: 1. Speak your idea */}
            <Tilt3DCard baseRotateDeg={-2} maxTilt={8}>
              <section className="paper-card rounded-[26px] p-6 sm:p-7 space-y-5">
                <div className="space-y-3" style={{ transform: "translateZ(18px)" }}>
                  <h2 className="font-serif-display text-2xl font-semibold text-[#2F1B12]">
                    1. Speak your idea
                  </h2>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F5E0CF] border border-[#E6C5AC] text-[#B5492B] shadow-[0_6px_14px_-4px_rgba(181,73,43,0.28)]">
                    <Mic className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="text-sm leading-relaxed text-[#6B4E3F]">
                    Just say what’s on your mind. FlowPath helps you shape it.
                  </p>
                </div>

                {/* 2x2 Tactile Raised Example Tiles */}
                <div
                  className="grid grid-cols-2 gap-2.5"
                  aria-label="Example spoken commands"
                  style={{ transform: "translateZ(26px)" }}
                >
                  {primaryFormats.map((fmt) => (
                    <div
                      key={fmt.id}
                      className="rounded-xl bg-[#FAF0E5] border border-[#E5CBB5] px-2.5 py-2.5 text-[11px] font-medium text-[#4D2E20] shadow-[0_6px_12px_-6px_rgba(74,38,22,0.2)] leading-snug"
                    >
                      <span className="text-[#C65334] mr-1" aria-hidden="true">
                        •
                      </span>
                      {fmt.exampleCommand}
                    </div>
                  ))}
                </div>
              </section>
            </Tilt3DCard>

            {/* Card 2: 2. End with 'FlowPath into...' */}
            <Tilt3DCard maxTilt={8} className="lg:translate-y-4 z-10">
              <section className="paper-card rounded-[26px] p-6 sm:p-7 space-y-5">
                <h2
                  className="font-serif-display text-2xl font-semibold text-[#2F1B12]"
                  style={{ transform: "translateZ(18px)" }}
                >
                  2. End with ‘FlowPath into…’
                </h2>

                {/* 3 Stacked 3D Split-Bar Examples */}
                <div
                  className="space-y-2.5"
                  aria-label="Command structure examples"
                  style={{ transform: "translateZ(28px)" }}
                >
                  <div className="flex items-stretch rounded-xl overflow-hidden shadow-[0_8px_18px_-8px_rgba(181,73,43,0.42)] border border-[#B5492B]/25">
                    <span className="inline-flex items-center gap-1 bg-[#E7A27A] px-3 py-2.5 text-xs font-semibold text-[#3A2116] shrink-0">
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      FlowPath
                    </span>
                    <span className="flex-1 bg-gradient-to-r from-[#BC4D31] to-[#A63D22] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#FFFDF9]">
                      into a résumé bullet
                    </span>
                  </div>

                  <div className="flex items-stretch rounded-xl overflow-hidden shadow-[0_8px_18px_-8px_rgba(216,116,66,0.38)] border border-[#D87442]/25">
                    <span className="inline-flex items-center gap-1 bg-[#F0B48A] px-3 py-2.5 text-xs font-semibold text-[#3A2116] shrink-0">
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      FlowPath
                    </span>
                    <span className="flex-1 bg-gradient-to-r from-[#E8834D] to-[#D96F3A] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#3A2116]">
                      into a GitHub README
                    </span>
                  </div>

                  <div className="flex items-stretch rounded-xl overflow-hidden shadow-[0_8px_18px_-8px_rgba(223,139,76,0.35)] border border-[#DF8B4C]/25">
                    <span className="inline-flex items-center gap-1 bg-[#F3C196] px-3 py-2.5 text-xs font-semibold text-[#3A2116] shrink-0">
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      FlowPath
                    </span>
                    <span className="flex-1 bg-gradient-to-r from-[#EEA05D] to-[#E28A48] px-3.5 py-2.5 text-xs sm:text-sm font-medium text-[#3A2116]">
                      into an interview answer
                    </span>
                  </div>
                </div>
              </section>
            </Tilt3DCard>

            {/* Card 3: 3. Get the format you need */}
            <Tilt3DCard baseRotateDeg={2} maxTilt={8}>
              <section className="paper-card rounded-[26px] p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-3" style={{ transform: "translateZ(18px)" }}>
                  <h2 className="font-serif-display text-2xl font-semibold text-[#2F1B12]">
                    3. Get the format you need
                  </h2>
                  <span className="inline-block rounded-full bg-gradient-to-b from-[#E57554] to-[#C85334] px-4 py-1 text-xs font-semibold text-[#FFFDF9] shadow-[0_6px_14px_-4px_rgba(181,73,43,0.45)]">
                    FlowPath
                  </span>
                  <p className="text-sm leading-relaxed text-[#6B4E3F]">
                    Different formats.
                    <br />A clearer you.
                  </p>
                </div>

                <div className="flex justify-end pt-1" style={{ transform: "translateZ(26px)" }}>
                  <CurledChecklistArtwork />
                </div>
              </section>
            </Tilt3DCard>
          </div>

          {/* Primary 3D Glow Button */}
          <div className="flex justify-center pt-3">
            <GlowClickButton
              onClick={onStartSpeaking}
              variant="primary"
              className="rounded-full px-9 py-4 text-base font-semibold"
            >
              Start speaking
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </GlowClickButton>
          </div>

          {/* Smaller Organized Section: More formats you could try */}
          <section className="paper-card-soft rounded-2xl px-6 py-4 max-w-4xl mx-auto">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#8A6A58] mb-2.5">
              More formats you could try
            </h3>
            <div className="flex flex-wrap gap-2">
              {moreFormats.map((fmt) => (
                <span
                  key={fmt.id}
                  className="inline-block rounded-lg bg-[#F5E8DA] border border-[#E4C9B3] px-3 py-1.5 text-xs font-medium text-[#4D2E20]"
                >
                  “{fmt.exampleCommand}”
                </span>
              ))}
            </div>
          </section>
        </motion.div>
      </main>
    </div>
  );
}
