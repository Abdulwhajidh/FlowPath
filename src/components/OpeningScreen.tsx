import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { FlowPathWaveEmblem } from "./FlowPathArtwork";
import { GlowClickButton } from "./Interactive3D";

interface OpeningScreenProps {
  onContinue: () => void;
}

export function OpeningScreen({ onContinue }: OpeningScreenProps) {
  return (
    <main className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6 py-12 perspective-stage">
      <motion.div
        initial={{ opacity: 0, y: 18, rotateX: 8 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xl mx-auto text-center flex flex-col items-center preserve-3d"
      >
        {/* Sculptural Layered FlowPath Emblem with 3D Orbital Rings */}
        <div className="mb-3">
          <FlowPathWaveEmblem size="lg" animate />
        </div>

        {/* Name */}
        <h1
          className="font-serif-display text-5xl sm:text-6xl font-semibold tracking-tight text-[#2F1B12] italic"
          style={{
            textShadow: "0 12px 28px rgba(181, 73, 43, 0.14)",
          }}
        >
          FlowPath
        </h1>

        {/* Main Tagline */}
        <p className="mt-4 text-xl sm:text-2xl font-medium text-[#4D2E20] text-balance">
          Turn your ideas into different formats.
        </p>

        {/* Short Human Explanation */}
        <p className="mt-4 max-w-md text-base leading-relaxed text-[#6B4E3F]">
          Speak about what you built in your own words. At the end, say{" "}
          <span className="font-semibold text-[#2F1B12]">‘FlowPath into…’</span> and tell us the
          format you need.
        </p>

        {/* Single Primary 3D Glow Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10"
        >
          <GlowClickButton
            onClick={onContinue}
            variant="primary"
            className="rounded-full px-8 py-4 text-base font-semibold"
          >
            Show me how it works
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </GlowClickButton>
        </motion.div>
      </motion.div>
    </main>
  );
}
