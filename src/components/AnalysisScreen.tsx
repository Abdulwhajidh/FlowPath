import { Check } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { AnalyzingBlocksArtwork, FlowPathLeafMark } from "./FlowPathArtwork";

interface AnalysisScreenProps {
  capturedThoughtPreview: string;
  targetFormatLabel: string;
  onComplete: () => void;
}

const STAGES = [
  { id: 1, label: "Capture" },
  { id: 2, label: "Understand command" },
  { id: 3, label: "Prepare format" },
];

export function AnalysisScreen({
  capturedThoughtPreview,
  targetFormatLabel,
  onComplete,
}: AnalysisScreenProps) {
  const [activeStage, setActiveStage] = useState(1);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setActiveStage(2), 480);
    const t2 = window.setTimeout(() => setActiveStage(3), 1020);
    const t3 = window.setTimeout(() => setIsReady(true), 1480);
    const t4 = window.setTimeout(() => onComplete(), 1880);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  return (
    <main
      className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12 perspective-stage"
      aria-live="polite"
      aria-label="Preparing your requested format"
    >
      <div className="w-full max-w-2xl mx-auto space-y-7 text-center preserve-3d">
        <div className="flex flex-col items-center space-y-2.5">
          <div className="relative flex items-center justify-center">
            <div className="absolute h-16 w-16 rounded-full border border-[#D96846]/35 animate-orbit-3d" />
            <FlowPathLeafMark className="w-8 h-8 relative z-10" />
          </div>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#2F1B12]">
            {isReady ? "Format ready" : "Preparing your requested format…"}
          </h1>
        </div>

        {/* 3D Spatial Transformation Theater */}
        <motion.div
          initial={{ opacity: 0, rotateX: 12, y: 18 }}
          animate={{ opacity: 1, rotateX: 0, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="paper-card rounded-[28px] p-6 sm:p-8 space-y-7 preserve-3d"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 perspective-stage">
            {/* Floating 3D Captured Thought Card */}
            <motion.div
              initial={{ opacity: 0, y: 16, rotateY: 16 }}
              animate={{ opacity: 1, y: 0, rotateY: 6 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-56 rounded-2xl border border-[#E6CEBA] bg-[#FAF0E4] p-4 text-left shadow-[0_14px_28px_-14px_rgba(74,38,22,0.22)]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9C3B20] mb-1">
                Captured thought
              </div>
              <p className="text-xs text-[#4D2E20] line-clamp-3 leading-relaxed">
                {capturedThoughtPreview}
              </p>
            </motion.div>

            {/* Glowing 3D Energy Conduit */}
            <div className="flex-1 flex flex-col items-center justify-center px-2 w-full sm:w-auto">
              <svg viewBox="0 0 140 36" className="w-28 sm:w-36 h-9" fill="none" aria-hidden="true">
                <motion.path
                  d="M4 18 C28 4, 48 32, 70 18 C92 4, 112 28, 136 18"
                  stroke="#D96846"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.circle
                  r="4"
                  fill="#E59A54"
                  initial={{ cx: 10, cy: 18, opacity: 0 }}
                  animate={{ cx: [10, 70, 130], cy: [18, 18, 18], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </svg>
            </div>

            {/* Aligned Target Format 3D Card */}
            <motion.div
              initial={{ opacity: 0.45, y: 12, rotateY: -16, scale: 0.94 }}
              animate={{
                opacity: activeStage >= 2 ? 1 : 0.5,
                y: activeStage >= 3 ? 0 : 4,
                rotateY: isReady ? 0 : -6,
                scale: isReady ? 1.03 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full sm:w-52 rounded-2xl border border-[#D96846]/40 bg-[#FFFDF9] p-4 text-left shadow-[0_16px_32px_-12px_rgba(181,73,43,0.28)]"
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8A6A58] mb-1">
                Target format
              </div>
              <div className="font-serif-display text-base font-semibold text-[#2F1B12]">
                {targetFormatLabel}
              </div>
            </motion.div>
          </div>

          {/* Three Connected Stages */}
          <div className="grid grid-cols-3 gap-3 items-center pt-3 border-t border-[#EBD8C7]">
            {STAGES.map((stage) => {
              const completed = isReady || activeStage > stage.id;
              const current = !isReady && activeStage === stage.id;
              return (
                <div key={stage.id} className="flex flex-col items-center gap-2">
                  <motion.div
                    animate={{ scale: current ? 1.12 : 1 }}
                    transition={{ duration: 0.25 }}
                    className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${
                      completed
                        ? "bg-[#B5492B] text-[#FFFDF9] shadow-[0_0_18px_rgba(181,73,43,0.5)]"
                        : current
                          ? "bg-[#E8825E] text-[#FFFDF9] shadow-[0_0_20px_rgba(229,154,84,0.65)]"
                          : "bg-[#F2E2D4] text-[#8A6A58]"
                    }`}
                  >
                    {completed ? <Check className="h-4 w-4" aria-hidden="true" /> : stage.id}
                  </motion.div>
                  <span
                    className={`text-xs sm:text-sm font-medium ${
                      completed || current ? "text-[#2F1B12]" : "text-[#9A7B6A]"
                    }`}
                  >
                    {stage.label}
                  </span>
                </div>
              );
            })}
          </div>

          <AnalyzingBlocksArtwork activeStage={activeStage} />
        </motion.div>
      </div>
    </main>
  );
}
