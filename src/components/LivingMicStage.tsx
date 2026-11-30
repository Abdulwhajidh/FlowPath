import { AnimatePresence, motion } from "motion/react";
import { Mic, Square } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface LivingMicStageProps {
  isListening: boolean;
  speechSupported: boolean;
  voiceEnergy: number;
  audioBands: number[];
  transcriptPulseKey: number;
  clickBurstKey: number;
  onToggle: () => void;
}

interface VariationDesign {
  id: string;
  coreGradient: string;
  ringColor: string;
  secondaryRingColor: string;
  auraGradient: string;
  wavePrimary: string;
  waveSecondary: string;
  glowShadow: string;
  barColor: string;
  orbitSpeedSec: number;
  tiltX: number;
  tiltY: number;
}

const TALKING_VARIATIONS: VariationDesign[] = [
  {
    id: "terracotta-pulse",
    coreGradient: "from-[#DA6948] via-[#B84729] to-[#8C2E15]",
    ringColor: "rgba(217, 104, 70, 0.72)",
    secondaryRingColor: "rgba(229, 154, 84, 0.58)",
    auraGradient: "from-[#F7C59F]/85 via-[#E4885F]/42 to-transparent",
    wavePrimary: "#D96846",
    waveSecondary: "#F1BF99",
    glowShadow:
      "0 10px 0 #6F220F, 0 28px 60px -10px rgba(171,66,37,0.78), 0 0 54px 12px rgba(229,154,84,0.68), inset 0 2px 10px rgba(255,244,232,0.52)",
    barColor: "#D96846",
    orbitSpeedSec: 8,
    tiltX: 66,
    tiltY: -14,
  },
  {
    id: "amber-gyro",
    coreGradient: "from-[#EAA158] via-[#D26E39] to-[#9E3D1C]",
    ringColor: "rgba(229, 154, 84, 0.85)",
    secondaryRingColor: "rgba(207, 93, 61, 0.62)",
    auraGradient: "from-[#FBE0B4]/90 via-[#EAA158]/46 to-transparent",
    wavePrimary: "#E59A54",
    waveSecondary: "#F6D5AE",
    glowShadow:
      "0 10px 0 #7E3015, 0 28px 62px -8px rgba(210,110,57,0.76), 0 0 60px 14px rgba(242,181,106,0.72), inset 0 2px 12px rgba(255,250,238,0.6)",
    barColor: "#E59A54",
    orbitSpeedSec: 5.5,
    tiltX: 56,
    tiltY: 22,
  },
  {
    id: "coral-aurora",
    coreGradient: "from-[#EA8063] via-[#C95238] to-[#982F1B]",
    ringColor: "rgba(234, 128, 99, 0.82)",
    secondaryRingColor: "rgba(246, 203, 165, 0.72)",
    auraGradient: "from-[#FAD0BE]/90 via-[#E27B5C]/45 to-transparent",
    wavePrimary: "#E07553",
    waveSecondary: "#F7CCB0",
    glowShadow:
      "0 10px 0 #772414, 0 30px 64px -10px rgba(201,82,56,0.78), 0 0 58px 14px rgba(234,128,99,0.68), inset 0 2px 10px rgba(255,245,240,0.56)",
    barColor: "#E07553",
    orbitSpeedSec: 6.8,
    tiltX: 72,
    tiltY: 16,
  },
  {
    id: "ember-resonance",
    coreGradient: "from-[#C85335] via-[#9F361C] to-[#74210E]",
    ringColor: "rgba(198, 83, 52, 0.82)",
    secondaryRingColor: "rgba(229, 154, 84, 0.75)",
    auraGradient: "from-[#F5C5A3]/88 via-[#C85335]/44 to-transparent",
    wavePrimary: "#C65334",
    waveSecondary: "#E9A978",
    glowShadow:
      "0 10px 0 #5E1B0C, 0 28px 60px -10px rgba(159,54,28,0.82), 0 0 62px 15px rgba(224,117,83,0.68), inset 0 2px 10px rgba(255,236,220,0.48)",
    barColor: "#C65334",
    orbitSpeedSec: 5,
    tiltX: 60,
    tiltY: -24,
  },
];

export function LivingMicStage({
  isListening,
  speechSupported,
  voiceEnergy,
  audioBands,
  transcriptPulseKey,
  clickBurstKey,
  onToggle,
}: LivingMicStageProps) {
  const [variationIdx, setVariationIdx] = useState(0);
  const lastSwitchAtRef = useRef(0);

  // Smoothly cycle through living 3D variations while speaking (reacts to vocal peaks + cadence)
  useEffect(() => {
    if (!isListening) {
      setVariationIdx(0);
      lastSwitchAtRef.current = 0;
      return;
    }

    const timer = window.setInterval(() => {
      const now = Date.now();
      if (now - lastSwitchAtRef.current >= 2600) {
        lastSwitchAtRef.current = now;
        setVariationIdx((prev) => (prev + 1) % TALKING_VARIATIONS.length);
      }
    }, 2800);

    return () => window.clearInterval(timer);
  }, [isListening]);

  // Also morph variation on noticeable vocal bursts or phrase updates while talking
  useEffect(() => {
    if (!isListening) return;
    if (voiceEnergy > 0.34 || transcriptPulseKey > 0) {
      const now = Date.now();
      if (now - lastSwitchAtRef.current >= 1650) {
        lastSwitchAtRef.current = now;
        setVariationIdx((prev) => (prev + 1) % TALKING_VARIATIONS.length);
      }
    }
  }, [isListening, voiceEnergy, transcriptPulseKey]);

  const activeVar = TALKING_VARIATIONS[variationIdx];
  const dynamicScale = isListening ? 1 + voiceEnergy * 0.14 : 1;

  // Build 20 radial equalizer spokes around the sphere
  const radialSpokes = Array.from({ length: 20 }, (_, i) => {
    const bandValue = audioBands[i % Math.max(1, audioBands.length)] ?? 0;
    const syntheticWave = isListening
      ? Math.max(0.18, bandValue, voiceEnergy * (0.55 + ((i + variationIdx) % 3) * 0.2))
      : 0.12;
    return {
      angleDeg: (360 / 20) * i,
      lengthPx: isListening ? 10 + syntheticWave * 28 : 6,
      opacity: isListening ? 0.52 + syntheticWave * 0.48 : 0.24,
    };
  });

  return (
    <div className="relative flex flex-col items-center justify-center my-2 w-full perspective-stage">
      {/* Ambient 3D Stage Behind Mic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center preserve-3d"
      >
        {/* Deep Volumetric 3D Aura Bloom */}
        <motion.div
          animate={{
            scale: isListening ? [1.05, 1.24 + voiceEnergy * 0.25, 1.05] : [0.96, 1.08, 0.96],
            opacity: isListening ? [0.75, 1, 0.75] : [0.58, 0.85, 0.58],
          }}
          transition={{
            duration: isListening ? 1.5 : 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute h-56 w-56 sm:h-64 sm:w-64 rounded-full bg-radial ${
            isListening
              ? activeVar.auraGradient
              : "from-[#F8DEC7]/90 via-[#F2BA93]/42 to-transparent"
          } blur-sm transition-colors duration-700`}
        />

        {/* Rotating Conic Luminous Rim Halo (always subtly alive; intensifies while talking) */}
        <motion.div
          animate={{
            rotate: 360,
            scale: isListening ? 1.06 + voiceEnergy * 0.12 : [0.98, 1.03, 0.98],
          }}
          transition={{
            rotate: { duration: isListening ? 5 : 14, repeat: Infinity, ease: "linear" },
            scale: { duration: isListening ? 0.4 : 3.6, repeat: isListening ? 0 : Infinity, ease: "easeInOut" },
          }}
          className="absolute h-44 w-44 sm:h-48 sm:w-48 rounded-full"
          style={{
            background: isListening
              ? `conic-gradient(from 0deg, transparent 0%, ${activeVar.ringColor} 28%, transparent 52%, ${activeVar.secondaryRingColor} 80%, transparent 100%)`
              : "conic-gradient(from 0deg, transparent 0%, rgba(224,117,83,0.45) 26%, transparent 50%, rgba(229,154,84,0.42) 78%, transparent 100%)",
            maskImage: "radial-gradient(circle, transparent 62%, black 66%, black 100%)",
            WebkitMaskImage: "radial-gradient(circle, transparent 62%, black 66%, black 100%)",
          }}
        />

        {/* Primary 3D Tilted Gyroscope Orbit with Luminous Node */}
        <motion.div
          animate={{
            rotateX: isListening ? activeVar.tiltX : 68,
            rotateY: isListening ? activeVar.tiltY : -12,
            rotateZ: 360,
            scale: isListening ? 1.04 + voiceEnergy * 0.14 : 1,
          }}
          transition={{
            rotateZ: {
              duration: isListening ? activeVar.orbitSpeedSec : 14,
              repeat: Infinity,
              ease: "linear",
            },
            rotateX: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            rotateY: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.2 },
          }}
          className="absolute h-56 w-56 sm:h-64 sm:w-64 rounded-full border-[1.5px]"
          style={{
            borderColor: isListening ? activeVar.ringColor : "rgba(217, 104, 70, 0.38)",
            boxShadow: isListening
              ? `0 0 38px ${activeVar.ringColor}`
              : "0 0 24px rgba(229, 154, 84, 0.28)",
          }}
        >
          <span
            className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-[#FFF7ED]"
            style={{
              boxShadow: isListening
                ? `0 0 14px 4px ${activeVar.ringColor}`
                : "0 0 10px 2px rgba(229, 154, 84, 0.7)",
            }}
          />
        </motion.div>

        {/* Secondary Reverse 3D Orbit Ring */}
        <motion.div
          animate={{
            rotateX: isListening ? activeVar.tiltX - 10 : 62,
            rotateY: isListening ? -activeVar.tiltY : 20,
            rotateZ: -360,
            scale: isListening ? 1 + voiceEnergy * 0.18 : 1,
          }}
          transition={{
            rotateZ: {
              duration: isListening ? activeVar.orbitSpeedSec * 1.35 : 18,
              repeat: Infinity,
              ease: "linear",
            },
            rotateX: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            rotateY: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 0.2 },
          }}
          className="absolute h-48 w-48 sm:h-56 sm:w-56 rounded-full border border-dashed"
          style={{
            borderColor: isListening ? activeVar.secondaryRingColor : "rgba(229, 154, 84, 0.44)",
          }}
        >
          <span
            className="absolute -bottom-1 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#FDE4C8]"
            style={{
              boxShadow: "0 0 12px 3px rgba(224, 117, 83, 0.65)",
            }}
          />
        </motion.div>

        {/* Variation-Specific 3rd 3D Resonance Ring while Talking */}
        <AnimatePresence>
          {isListening && (
            <motion.div
              key={activeVar.id}
              initial={{ scale: 0.72, opacity: 0 }}
              animate={{
                scale: [0.95, 1.32 + voiceEnergy * 0.25, 1.5],
                opacity: [0.68, 0.35, 0],
                rotate: variationIdx % 2 === 0 ? 45 : -45,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
              className="absolute h-40 w-40 sm:h-44 sm:w-44 rounded-full border-2"
              style={{
                borderColor: activeVar.ringColor,
                boxShadow: `0 0 30px ${activeVar.ringColor}`,
              }}
            />
          )}
        </AnimatePresence>

        {/* 3D Radial Frequency Crown Spokes around the Mic Sphere */}
        <div className="absolute flex items-center justify-center">
          {radialSpokes.map((spoke) => (
            <span
              key={spoke.angleDeg}
              className="absolute w-[3px] rounded-full transition-all duration-150"
              style={{
                height: `${spoke.lengthPx}px`,
                opacity: spoke.opacity,
                backgroundColor: isListening ? activeVar.barColor : "#E4B18D",
                boxShadow: isListening ? `0 0 10px ${activeVar.ringColor}` : "none",
                transform: `rotate(${spoke.angleDeg}deg) translateY(-${isListening ? 82 + voiceEnergy * 8 : 76}px)`,
              }}
            />
          ))}
        </div>

        {/* Horizontal Dual-Layer Waveforms (shift amplitude & color per variation) */}
        <svg
          viewBox="0 0 560 140"
          className="w-[340px] sm:w-[540px] h-32 opacity-95"
          fill="none"
        >
          <motion.path
            d={
              variationIdx % 2 === 0
                ? "M10 70 C55 70, 75 30, 110 70 C135 102, 155 40, 185 70 L375 70 C405 40, 425 102, 450 70 C485 30, 505 70, 550 70"
                : "M10 70 C48 45, 78 98, 108 70 C136 42, 158 95, 188 70 L372 70 C402 95, 424 42, 452 70 C482 98, 512 45, 550 70"
            }
            stroke={isListening ? activeVar.wavePrimary : "#E7B38F"}
            strokeWidth={isListening ? "2.4" : "2"}
            animate={{
              opacity: isListening ? [0.58, 1, 0.58] : [0.55, 0.85, 0.55],
              scaleY: isListening ? 1 + voiceEnergy * 0.92 : [0.95, 1.08, 0.95],
            }}
            transition={{
              duration: isListening ? 0.95 : 2.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "280px 70px" }}
          />
          <motion.path
            d="M35 70 C75 70, 95 48, 125 70 C145 88, 165 52, 195 70 L365 70 C395 52, 415 88, 435 70 C465 48, 485 70, 525 70"
            stroke={isListening ? activeVar.waveSecondary : "#F4D3B8"}
            strokeWidth="2.8"
            animate={{
              opacity: isListening ? [0.65, 1, 0.65] : [0.7, 0.95, 0.7],
              scaleY: isListening ? 1 + voiceEnergy * 0.65 : [1, 1.12, 1],
            }}
            transition={{
              duration: isListening ? 1.2 : 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "280px 70px" }}
          />
        </svg>

        {/* Expanding 3D Glow Shockwave on Mic Click */}
        <AnimatePresence>
          {clickBurstKey > 0 && (
            <motion.div
              key={clickBurstKey}
              initial={{ scale: 0.65, opacity: 0.95 }}
              animate={{ scale: 2.35, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="absolute h-36 w-36 rounded-full border-2 border-[#E59A54]"
              style={{
                boxShadow: "0 0 46px 12px rgba(224, 117, 83, 0.6)",
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Main 3D Living Glow Microphone Sphere Button */}
      <motion.button
        type="button"
        onClick={onToggle}
        disabled={!speechSupported}
        aria-label={
          isListening
            ? "Stop listening and prepare FlowPath format"
            : "Tap to speak your idea and FlowPath command"
        }
        aria-pressed={isListening}
        animate={{
          y: isListening ? 0 : [-2.5, 2.5, -2.5],
          scale: dynamicScale,
        }}
        transition={{
          y: { duration: 3.2, repeat: isListening ? 0 : Infinity, ease: "easeInOut" },
          scale: { duration: 0.14 },
        }}
        whileHover={{ scale: 1.05, y: -4 }}
        whileTap={{ scale: 0.94, y: 2 }}
        style={{
          boxShadow: isListening ? activeVar.glowShadow : undefined,
        }}
        className={`relative z-10 h-32 w-32 sm:h-36 sm:w-36 rounded-full flex items-center justify-center overflow-hidden transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5492B] disabled:opacity-45 cursor-pointer ${
          isListening
            ? `bg-gradient-to-b ${activeVar.coreGradient} text-[#FFFDF9] ring-4 ring-[#F6CFAF]`
            : "bg-gradient-to-b from-[#FFFDF9] via-[#FAF0E4] to-[#F3D8C0] text-[#B5492B] border-[3px] border-[#E7B591] shadow-[0_8px_0_#D8B192,0_24px_48px_-14px_rgba(74,38,22,0.34),0_0_38px_4px_rgba(232,130,94,0.42),inset_0_2px_10px_rgba(255,255,255,0.98)] hover:border-[#C65334] hover:shadow-[0_10px_0_#D8B192,0_28px_58px_-10px_rgba(181,73,43,0.48),0_0_52px_8px_rgba(232,130,94,0.58)]"
        }`}
      >
        {/* Top Hemisphere 3D Specular Glass Sheen Sweep */}
        <motion.span
          aria-hidden="true"
          animate={{ x: ["-130%", "150%"] }}
          transition={{
            duration: isListening ? 2.2 : 4.2,
            repeat: Infinity,
            repeatDelay: isListening ? 0.6 : 1.4,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        {/* Inner Core Luminous Glow Orb */}
        <motion.span
          aria-hidden="true"
          animate={{
            scale: isListening ? [0.9, 1.15 + voiceEnergy * 0.25, 0.9] : [0.92, 1.05, 0.92],
            opacity: isListening ? [0.45, 0.85, 0.45] : [0.3, 0.55, 0.3],
          }}
          transition={{
            duration: isListening ? 1.2 : 2.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`pointer-events-none absolute h-20 w-20 rounded-full blur-md ${
            isListening ? "bg-[#FFF1DF]/35" : "bg-[#F4B58D]/40"
          }`}
        />

        <span className="relative z-10 flex items-center justify-center">
          {isListening ? (
            <Square className="h-10 w-10 fill-current drop-shadow-[0_2px_10px_rgba(255,255,255,0.45)]" aria-hidden="true" />
          ) : (
            <Mic className="h-11 w-11 stroke-[1.9] drop-shadow-[0_4px_12px_rgba(181,73,43,0.28)]" aria-hidden="true" />
          )}
        </span>
      </motion.button>

      <p className="relative z-10 mt-4 text-sm font-semibold text-[#2F1B12]">
        {isListening ? "Tap to finish speaking" : "Tap to speak"}
      </p>
    </div>
  );
}
