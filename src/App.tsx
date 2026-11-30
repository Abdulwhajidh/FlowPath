import { AnimatePresence, motion } from "motion/react";
import { useCallback, useState } from "react";
import { AnalysisScreen } from "./components/AnalysisScreen";
import { WarmPaperBackdrop } from "./components/FlowPathArtwork";
import { InstructionScreen } from "./components/InstructionScreen";
import { OpeningScreen } from "./components/OpeningScreen";
import { ResultScreen } from "./components/ResultScreen";
import { ShowcaseSequence } from "./components/ShowcaseSequence";
import { VoiceDashboard } from "./components/VoiceDashboard";
import type { AppScreen, FlowPathResult } from "./types/flowpath";
import { parseFlowPathSpeech } from "./utils/flowpathEngine";

export default function App() {
  const [screen, setScreen] = useState<AppScreen>("opening");
  const [draftSpeechText, setDraftSpeechText] = useState("");
  const [dashboardError, setDashboardError] = useState<string | null>(null);
  const [pendingResult, setPendingResult] = useState<FlowPathResult | null>(null);

  const handleSpeechSubmitted = useCallback((rawSpeechText: string) => {
    const outcome = parseFlowPathSpeech(rawSpeechText);

    if (outcome.status !== "ok") {
      setDraftSpeechText(rawSpeechText);
      setDashboardError(outcome.message);
      return;
    }

    setDashboardError(null);
    setDraftSpeechText(rawSpeechText);
    setPendingResult(outcome.result);
    setScreen("analyzing");
  }, []);

  const handleAnalysisComplete = useCallback(() => {
    setScreen("result");
  }, []);

  const handleSpeakAnother = useCallback(() => {
    setDraftSpeechText("");
    setDashboardError(null);
    setPendingResult(null);
    setScreen("dashboard");
  }, []);

  const handleStartAgain = useCallback(() => {
    setDraftSpeechText("");
    setDashboardError(null);
    setPendingResult(null);
    setScreen("dashboard");
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FBF5EE] text-[#3A2116] overflow-x-hidden">
      <WarmPaperBackdrop />

      {screen === "showcase" && (
        <ShowcaseSequence onComplete={() => setScreen("instructions")} />
      )}

      <AnimatePresence mode="wait">
        {screen === "opening" && (
          <motion.div
            key="opening"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <OpeningScreen onContinue={() => setScreen("showcase")} />
          </motion.div>
        )}

        {screen === "instructions" && (
          <motion.div
            key="instructions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <InstructionScreen
              onBack={() => setScreen("opening")}
              onStartSpeaking={() => setScreen("dashboard")}
            />
          </motion.div>
        )}

        {screen === "dashboard" && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <VoiceDashboard
              initialText={draftSpeechText}
              errorBanner={dashboardError}
              onClearErrorBanner={() => setDashboardError(null)}
              onBackToInstructions={() => {
                setDashboardError(null);
                setScreen("instructions");
              }}
              onSubmitSpeech={handleSpeechSubmitted}
            />
          </motion.div>
        )}

        {screen === "analyzing" && pendingResult && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <AnalysisScreen
              capturedThoughtPreview={pendingResult.capturedThought}
              targetFormatLabel={pendingResult.formatLabel}
              onComplete={handleAnalysisComplete}
            />
          </motion.div>
        )}

        {screen === "result" && pendingResult && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ResultScreen
              result={pendingResult}
              onSpeakAnother={handleSpeakAnother}
              onStartAgain={handleStartAgain}
              onBackToInstructions={() => setScreen("instructions")}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
