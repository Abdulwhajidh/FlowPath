import { AnimatePresence, motion } from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { useRef, useState } from "react";

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  baseRotateDeg?: number;
}

/**
 * Interactive 3D perspective card with cursor-driven tilt and warm specular sheen.
 */
export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 7,
  baseRotateDeg = 0,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * maxTilt * 2;
    const rx = -(py - 0.5) * maxTilt * 2;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div className={`perspective-stage ${className}`}>
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          rotateZ: tilt.active ? 0 : baseRotateDeg,
          scale: tilt.active ? 1.015 : 1,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24, mass: 0.6 }}
        className="relative h-full preserve-3d will-change-transform"
      >
        {/* Dynamic warm specular light sheen tracking pointer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
          style={{
            opacity: tilt.active ? 0.55 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 250, 242, 0.72) 0%, rgba(232, 130, 94, 0.14) 38%, transparent 72%)`,
          }}
        />
        {children}
      </motion.div>
    </div>
  );
}

interface GlowClickButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "ceramic";
  className?: string;
  ariaLabel?: string;
}

interface GlowPulse {
  id: number;
  x: number;
  y: number;
}

/**
 * 3D extruded button that emits an expanding warm 3D luminous glow burst on every click.
 */
export function GlowClickButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  className = "",
  ariaLabel,
}: GlowClickButtonProps) {
  const [pulses, setPulses] = useState<GlowPulse[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const id = Date.now() + Math.random();
    setPulses((prev) => [...prev, { id, x, y }]);
    window.setTimeout(() => {
      setPulses((prev) => prev.filter((p) => p.id !== id));
    }, 650);
    onClick?.();
  };

  const baseStyle =
    variant === "primary"
      ? "terracotta-button text-[#FFFDF9]"
      : "ceramic-3d-button text-[#2F1B12]";

  return (
    <button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={handleClick}
      className={`relative overflow-hidden select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B5492B] disabled:opacity-45 ${baseStyle} ${className}`}
    >
      {/* Subtle 3D top-edge light sweep on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(120deg, transparent 20%, rgba(255, 255, 255, 0.24) 50%, transparent 80%)",
        }}
      />

      {/* Expanding 3D Glow Shockwave Ripples on Click */}
      <AnimatePresence>
        {pulses.map((pulse) => (
          <motion.span
            key={pulse.id}
            aria-hidden="true"
            initial={{ scale: 0.2, opacity: 0.9 }}
            animate={{ scale: 3.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{
              left: pulse.x,
              top: pulse.y,
              transform: "translate(-50%, -50%)",
              background:
                variant === "primary"
                  ? "radial-gradient(circle, rgba(255, 240, 214, 0.85) 0%, rgba(232, 130, 94, 0.45) 45%, transparent 72%)"
                  : "radial-gradient(circle, rgba(224, 117, 83, 0.55) 0%, rgba(229, 154, 84, 0.32) 48%, transparent 72%)",
            }}
            className="pointer-events-none absolute h-24 w-24 rounded-full"
          />
        ))}
      </AnimatePresence>

      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
