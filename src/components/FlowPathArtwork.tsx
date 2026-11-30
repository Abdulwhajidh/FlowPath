import { motion } from "motion/react";

/**
 * Multi-layered 3D terracotta/coral/amber sculptural paper wave ribbon
 * with subtle 3D orbital halo for a futuristic, architectural feel.
 */
export function FlowPathWaveEmblem({
  size = "lg",
  animate = true,
}: {
  size?: "lg" | "md" | "sm";
  animate?: boolean;
}) {
  const sizeClass =
    size === "lg"
      ? "w-60 h-28 sm:w-72 sm:h-32"
      : size === "md"
        ? "w-40 h-18"
        : "w-10 h-5";

  const svg = (
    <div className="relative inline-flex items-center justify-center perspective-stage">
      {size !== "sm" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className={`rounded-full border border-[#D96846]/30 animate-orbit-3d ${
              size === "lg" ? "w-64 h-64 sm:w-72 sm:h-72" : "w-44 h-44"
            }`}
            style={{
              boxShadow: "0 0 28px rgba(224, 117, 83, 0.22)",
            }}
          />
          <div
            className={`absolute rounded-full border border-[#E59A54]/35 animate-orbit-3d-reverse ${
              size === "lg" ? "w-52 h-52 sm:w-60 sm:h-60" : "w-36 h-36"
            }`}
          />
        </div>
      )}

      <svg
        viewBox="0 0 280 116"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${sizeClass} relative z-10 ${size !== "sm" ? "animate-float-3d" : ""}`}
        role="img"
        aria-label="FlowPath layered wave emblem"
      >
        <defs>
          <linearGradient id="wave-deep" x1="15" y1="60" x2="265" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9A371D" />
            <stop offset="45%" stopColor="#B84B2E" />
            <stop offset="100%" stopColor="#8F331B" />
          </linearGradient>
          <linearGradient id="wave-terracotta" x1="15" y1="35" x2="265" y2="75" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#D66847" />
            <stop offset="50%" stopColor="#BC4D2F" />
            <stop offset="100%" stopColor="#D9724F" />
          </linearGradient>
          <linearGradient id="wave-coral" x1="18" y1="70" x2="262" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4845B" />
            <stop offset="55%" stopColor="#F09C68" />
            <stop offset="100%" stopColor="#DF734D" />
          </linearGradient>
          <linearGradient id="wave-amber" x1="20" y1="45" x2="260" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F4B278" />
            <stop offset="55%" stopColor="#F8C894" />
            <stop offset="100%" stopColor="#E8925C" />
          </linearGradient>
          <filter id="wave-shadow" x="-15%" y="-20%" width="130%" height="155%">
            <feDropShadow dx="0" dy="12" stdDeviation="8" floodColor="#8C341A" floodOpacity="0.24" />
          </filter>
        </defs>

        <g filter="url(#wave-shadow)">
          <path
            d="M18 58 C56 12, 108 10, 148 52 C188 94, 224 88, 264 46 C234 98, 186 108, 142 66 C100 26, 56 32, 18 58 Z"
            fill="url(#wave-deep)"
          />
          <path
            d="M14 54 C52 20, 104 22, 146 60 C186 96, 228 84, 266 48 C236 86, 188 98, 144 58 C102 18, 54 20, 14 54 Z"
            fill="url(#wave-terracotta)"
          />
          <path
            d="M12 52 C56 34, 102 30, 144 66 C188 102, 232 76, 266 50 C236 74, 192 92, 148 56 C104 20, 56 26, 12 52 Z"
            fill="url(#wave-coral)"
          />
          <path
            d="M16 54 C62 48, 102 36, 144 70 C184 100, 228 70, 262 52 C230 66, 188 86, 148 54 C108 22, 62 36, 16 54 Z"
            fill="url(#wave-amber)"
          />
          <path
            d="M18 54 C62 46, 102 36, 144 68 C184 96, 226 68, 260 52"
            stroke="#FFF4E6"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.8"
          />
        </g>
      </svg>
    </div>
  );

  if (!animate) return svg;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, rotateX: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
      className="inline-flex items-center justify-center perspective-stage"
    >
      {svg}
    </motion.div>
  );
}

export function FlowPathLeafMark({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path d="M8 26 C8 16, 15 8, 26 6 C25 17, 18 24, 8 26 Z" fill="#C65A38" />
      <path d="M6 26 C6 19, 10 13, 17 10 C15 17, 11 22, 6 26 Z" fill="#E59560" />
      <path d="M8 26 C13 21, 19 14, 24 8" stroke="#FFF7EE" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CurledChecklistArtwork() {
  return (
    <svg viewBox="0 0 180 112" fill="none" className="w-40 h-24" aria-hidden="true">
      <defs>
        <filter id="curl-shadow" x="-15%" y="-15%" width="135%" height="145%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#4A2414" floodOpacity="0.16" />
        </filter>
      </defs>
      <path d="M114 48 C126 18, 154 8, 166 24 C150 28, 142 40, 128 54 Z" fill="#E47B46" />
      <path d="M28 84 L120 84 C132 84, 140 76, 142 66 L52 66 C40 66, 32 74, 28 84 Z" fill="#ECD7C2" />
      <path d="M32 76 L124 76 C136 76, 144 66, 146 54 L56 54 C44 54, 36 64, 32 76 Z" fill="#F4E4D4" />
      <g filter="url(#curl-shadow)">
        <path
          d="M42 26 L132 22 C130 46, 128 62, 116 70 L32 72 C42 60, 44 44, 42 26 Z"
          fill="#FFFDF8"
          stroke="#E8CEB8"
          strokeWidth="1"
        />
        <rect x="54" y="34" width="7" height="7" rx="1.5" fill="#E47B46" />
        <rect x="67" y="35.5" width="46" height="4" rx="2" fill="#D5734E" />
        <rect x="54" y="47" width="7" height="7" rx="1.5" fill="#E89E6B" />
        <rect x="67" y="48.5" width="38" height="4" rx="2" fill="#E2C3AA" />
        <rect x="53" y="60" width="7" height="7" rx="1.5" fill="#E89E6B" />
        <rect x="66" y="61.5" width="30" height="4" rx="2" fill="#E2C3AA" />
      </g>
    </svg>
  );
}

/**
 * 3D-inspired cylinder, cube, and stepped blocks with levitating depth transitions
 */
export function AnalyzingBlocksArtwork({ activeStage }: { activeStage: number }) {
  return (
    <svg viewBox="0 0 220 58" fill="none" className="w-48 h-12 mx-auto" aria-hidden="true">
      <ellipse cx="48" cy="50" rx="22" ry="4" fill="#D9B496" opacity="0.6" />
      <ellipse cx="108" cy="50" rx="22" ry="4" fill="#D9B496" opacity="0.6" />
      <ellipse cx="170" cy="50" rx="28" ry="4.5" fill="#D9B496" opacity="0.6" />

      {/* Block 1: Terracotta Cylinder */}
      <motion.g
        animate={{
          y: activeStage >= 1 ? [-1, -4, -1] : 2,
        }}
        transition={{ duration: 2.2, repeat: activeStage >= 1 ? Infinity : 0, ease: "easeInOut" }}
      >
        <path d="M34 26 L34 44 C34 47, 62 47, 62 44 L62 26 Z" fill="#D45D3F" />
        <ellipse cx="48" cy="26" rx="14" ry="4.5" fill="#F09172" />
      </motion.g>

      {/* Block 2: Warm Amber Cube */}
      <motion.g
        animate={{
          y: activeStage >= 2 ? [-1, -5, -1] : 2,
        }}
        transition={{
          duration: 2.2,
          delay: 0.25,
          repeat: activeStage >= 2 ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <polygon points="108,16 126,23 108,30 90,23" fill="#FAD3A4" />
        <polygon points="90,23 108,30 108,46 90,39" fill="#E8A266" />
        <polygon points="108,30 126,23 126,39 108,46" fill="#D98448" />
      </motion.g>

      {/* Block 3: Stepped Coral/Terracotta Pedestal */}
      <motion.g
        animate={{
          y: activeStage >= 3 ? [-1, -6, -1] : 2,
        }}
        transition={{
          duration: 2.2,
          delay: 0.5,
          repeat: activeStage >= 3 ? Infinity : 0,
          ease: "easeInOut",
        }}
      >
        <polygon points="170,22 196,31 170,40 144,31" fill="#F1A778" />
        <polygon points="144,31 170,40 170,47 144,38" fill="#DF7C50" />
        <polygon points="170,40 196,31 196,38 170,47" fill="#C45835" />
        <polygon points="170,13 186,19 170,25 154,19" fill="#F9C69D" />
        <polygon points="154,19 170,25 170,32 154,26" fill="#E38155" />
        <polygon points="170,25 186,19 186,26 170,32" fill="#C75A36" />
      </motion.g>
    </svg>
  );
}

export function BotanicalHillsArtwork() {
  return (
    <svg
      viewBox="0 0 260 150"
      fill="none"
      className="w-full h-36 block"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M15 48 C28 36, 48 38, 62 46 C76 34, 98 38, 108 52 L15 52 Z"
        fill="#F4D3BE"
        opacity="0.65"
      />
      <path d="M0 78 C55 56, 115 86, 175 68 C215 56, 240 62, 260 72 L260 150 L0 150 Z" fill="#EFD2B7" />
      <path d="M0 102 C70 84, 130 112, 200 90 C228 82, 246 86, 260 92 L260 150 L0 150 Z" fill="#E5BD98" />
      <path d="M0 124 C75 112, 150 132, 260 110 L260 150 L0 150 Z" fill="#D6A57E" />
      <g>
        <path d="M214 150 C216 112, 224 72, 232 34" stroke="#7F8A5B" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M224 96 C206 86, 198 68, 204 54 C216 62, 224 78, 224 96 Z" fill="#C97343" />
        <path d="M227 72 C244 62, 252 44, 248 30 C234 38, 226 54, 227 72 Z" fill="#E39758" />
        <path d="M218 118 C196 106, 182 88, 184 70 C200 80, 212 96, 218 118 Z" fill="#8A9666" />
        <path d="M221 124 C244 114, 256 96, 254 78 C238 88, 226 104, 221 124 Z" fill="#6E7C4D" />
        <path d="M198 144 C174 134, 162 118, 166 104 C182 112, 192 126, 198 144 Z" fill="#C86D41" />
        <path d="M236 146 C252 134, 260 120, 258 106 C244 114, 238 128, 236 146 Z" fill="#59663D" />
      </g>
    </svg>
  );
}

export function StudentAvatarIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8 rounded-full" aria-hidden="true">
      <rect width="40" height="40" rx="20" fill="#F3DCCB" />
      <path d="M8 38 C10 30, 15 27, 20 27 C25 27, 30 30, 32 38 Z" fill="#7B5642" />
      <path d="M12 17 C12 10, 28 10, 28 17 L28 24 C28 25, 12 25, 12 24 Z" fill="#3B2318" />
      <circle cx="20" cy="17.5" r="6" fill="#F0C2A2" />
      <path d="M14 15 C16 11, 24 11, 26 15 C24 13, 16 13, 14 15 Z" fill="#3B2318" />
    </svg>
  );
}

/**
 * Warm futuristic architectural 3D backdrop:
 * Preserves the exact warm cream & peach waves while adding a subtle 3D perspective floor grid
 * and floating translucent warm orbital rings.
 */
export function WarmPaperBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
      {/* Subtle 3D architectural perspective floor plane */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55vh] opacity-35"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(181, 73, 43, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(181, 73, 43, 0.08) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          transform: "perspective(760px) rotateX(68deg) scale(1.4)",
          transformOrigin: "bottom center",
          maskImage: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 92%)",
          WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 92%)",
        }}
      />

      {/* Top-right soft organic peach wave */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -top-28 -right-28 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] opacity-75"
        fill="none"
      >
        <path
          d="M190 0 C255 110, 415 135, 515 255 C575 325, 580 460, 600 540 L600 0 Z"
          fill="#F4D7C5"
          opacity="0.55"
        />
        <path
          d="M295 0 C355 95, 475 115, 565 225 L600 280 L600 0 Z"
          fill="#E8A282"
          opacity="0.22"
        />
      </svg>

      {/* Bottom-left soft organic peach wave */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -bottom-32 -left-32 w-[440px] h-[440px] sm:w-[580px] sm:h-[580px] opacity-75"
        fill="none"
      >
        <path
          d="M0 145 C115 205, 155 360, 285 430 C385 485, 480 510, 580 600 L0 600 Z"
          fill="#F2D2BE"
          opacity="0.55"
        />
        <path
          d="M0 265 C105 325, 150 435, 250 510 C310 555, 360 580, 410 600 L0 600 Z"
          fill="#E28462"
          opacity="0.16"
        />
      </svg>

      {/* Floating subtle 3D translucent warm rings */}
      <motion.div
        animate={{ y: [-6, 8, -6], rotateZ: [0, 8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute top-28 left-[9%] h-28 w-28 rounded-full border border-[#D96846]/18 bg-gradient-to-br from-[#FFFDF9]/50 to-transparent"
      />
      <motion.div
        animate={{ y: [8, -8, 8], rotateZ: [0, -10, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="hidden md:block absolute bottom-28 right-[8%] h-36 w-36 rounded-full border border-[#E59A54]/20 bg-gradient-to-tl from-[#F7E0CC]/45 to-transparent"
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 34%, rgba(255, 251, 245, 0.92) 0%, rgba(251, 245, 238, 0) 68%)",
        }}
      />
    </div>
  );
}
