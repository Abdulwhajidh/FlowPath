import { ArrowRight, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { FlowPathWaveEmblem } from "./FlowPathArtwork";
import { GlowClickButton } from "./Interactive3D";

interface ShowcaseSequenceProps {
  onComplete: () => void;
}

type PlaybackState = "loading" | "playing" | "needs-tap" | "error";

const SHOWCASE_ASSET_SRC = "/assets/flowpath/FlowPath_Final_Advertisement_a023bd79.mp4";

export function ShowcaseSequence({ onComplete }: ShowcaseSequenceProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const completedRef = useRef(false);
  const playInFlightRef = useRef(false);
  const hasErrorRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [playbackState, setPlaybackState] = useState<PlaybackState>("loading");

  const triggerComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, 320);
  }, [onComplete]);

  const attemptStartPlayback = useCallback(async (preferUnmuted: boolean) => {
    const video = videoRef.current;
    if (!video || playInFlightRef.current || hasErrorRef.current || video.error) {
      if (video?.error) {
        hasErrorRef.current = true;
        setPlaybackState("error");
      }
      return;
    }

    playInFlightRef.current = true;

    try {
      if (preferUnmuted) {
        try {
          video.muted = false;
          setIsMuted(false);
          await video.play();
          if (!hasErrorRef.current) {
            setPlaybackState("playing");
          }
          return;
        } catch {
          if (hasErrorRef.current || video.error) {
            hasErrorRef.current = true;
            setPlaybackState("error");
            return;
          }
          // Fall through to muted autoplay if browser blocks unmuted start
        }
      }

      try {
        video.muted = true;
        setIsMuted(true);
        await video.play();
        if (!hasErrorRef.current) {
          setPlaybackState("playing");
        }
      } catch {
        if (hasErrorRef.current || video.error) {
          hasErrorRef.current = true;
          setPlaybackState("error");
        } else {
          setPlaybackState("needs-tap");
        }
      }
    } finally {
      playInFlightRef.current = false;
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number | null = null;
    let cancelled = false;

    const syncProgress = () => {
      if (cancelled) return;
      if (video.duration && Number.isFinite(video.duration)) {
        const pct = Math.min(100, (video.currentTime / video.duration) * 100);
        setProgress(pct);
      }
      if (!video.paused && !video.ended) {
        rafId = requestAnimationFrame(syncProgress);
      }
    };

    const handlePlaying = () => {
      if (cancelled || hasErrorRef.current) return;
      setPlaybackState("playing");
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncProgress);
    };

    video.addEventListener("playing", handlePlaying);

    void attemptStartPlayback(true);
    rafId = requestAnimationFrame(syncProgress);

    return () => {
      cancelled = true;
      video.removeEventListener("playing", handlePlaying);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      video.pause();
    };
  }, [attemptStartPlayback]);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video || hasErrorRef.current) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (video.paused && !video.ended) {
      void attemptStartPlayback(!nextMuted);
    }
  };

  const handleStageTap = () => {
    const video = videoRef.current;
    if (!video || playbackState === "error" || hasErrorRef.current) return;

    if (video.paused || playbackState === "needs-tap") {
      void attemptStartPlayback(true);
      return;
    }

    if (video.muted) {
      video.muted = false;
      setIsMuted(false);
    }
  };

  const handleRetry = () => {
    const video = videoRef.current;
    if (!video) return;
    hasErrorRef.current = false;
    setProgress(0);
    setPlaybackState("loading");
    video.load();
    void attemptStartPlayback(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.012 }}
      animate={{ opacity: isExiting ? 0 : 1, scale: isExiting ? 0.99 : 1 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 w-screen h-screen overflow-hidden bg-[#EFE2D5] select-none"
      onContextMenu={(e) => e.preventDefault()}
    >
      {/* Pure CSS warm ceramic studio backdrop matching FlowPath's palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(251, 245, 238, 0.9) 0%, rgba(239, 226, 213, 0.96) 55%, rgba(226, 203, 183, 0.95) 100%)",
        }}
      />

      {/* Ambient warm terracotta and apricot light aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[720px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(224, 117, 83, 0.28) 0%, rgba(229, 154, 84, 0.16) 50%, transparent 75%)",
        }}
      />

      {/* Interactive surface for tap-to-play / tap-to-unmute */}
      <div
        onClick={handleStageTap}
        className="relative z-10 w-full h-full flex items-center justify-center"
      >
        <video
          ref={videoRef}
          src={SHOWCASE_ASSET_SRC}
          autoPlay
          playsInline
          preload="auto"
          disablePictureInPicture
          controlsList="nodownload nofullscreen noremoteplayback"
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.duration && Number.isFinite(v.duration)) {
              setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
            }
          }}
          onLoadedData={() => {
            if (!hasErrorRef.current && videoRef.current && !videoRef.current.paused) {
              setPlaybackState("playing");
            }
          }}
          onPlaying={() => {
            if (!hasErrorRef.current) {
              setPlaybackState("playing");
            }
          }}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration && Number.isFinite(v.duration)) {
              setProgress(Math.min(100, (v.currentTime / v.duration) * 100));
            }
            if (!v.paused && v.currentTime > 0 && !hasErrorRef.current) {
              setPlaybackState("playing");
            }
          }}
          onCanPlay={() => {
            const v = videoRef.current;
            if (v && v.paused && playbackState === "loading" && !hasErrorRef.current) {
              void attemptStartPlayback(!isMuted);
            }
          }}
          onEnded={() => {
            setProgress(100);
            triggerComplete();
          }}
          onError={() => {
            hasErrorRef.current = true;
            setPlaybackState("error");
          }}
          className="w-full h-full object-contain pointer-events-none"
        />

        {/* Soft edge glaze integrating the motion canvas into the webpage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_62%,rgba(239,226,213,0.42)_100%)]"
        />

        {/* Subtle loading shimmer while first frames buffer */}
        {playbackState === "loading" && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#EFE2D5]/65">
            <FlowPathWaveEmblem size="md" animate />
            <p className="text-sm font-medium text-[#6B4E3F] tracking-wide">
              Preparing FlowPath showcase…
            </p>
          </div>
        )}

        {/* Interactive fallback ONLY if browser autoplay policy blocks both unmuted & muted playback */}
        {playbackState === "needs-tap" && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[#EFE2D5]/75 px-6 text-center"
          >
            <FlowPathWaveEmblem size="md" animate />
            <GlowClickButton
              onClick={() => void attemptStartPlayback(true)}
              variant="primary"
              className="rounded-full px-8 py-4 text-base font-semibold"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Play FlowPath overview
            </GlowClickButton>
          </div>
        )}

        {/* Calm recovery card if media fails to load rather than silently skipping */}
        {playbackState === "error" && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-0 flex items-center justify-center bg-[#EFE2D5]/90 px-6"
          >
            <div className="paper-card max-w-md w-full rounded-[26px] p-7 text-center space-y-5">
              <div className="flex justify-center">
                <FlowPathWaveEmblem size="sm" animate={false} />
              </div>
              <div className="space-y-2">
                <h2 className="font-serif-display text-2xl font-semibold text-[#2F1B12]">
                  Showcase video unavailable
                </h2>
                <p className="text-sm text-[#6B4E3F] leading-relaxed">
                  The preview clip couldn’t start right now. You can retry playback or continue
                  straight into FlowPath.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <GlowClickButton
                  onClick={handleRetry}
                  variant="ceramic"
                  className="rounded-full px-5 py-2.5 text-sm font-medium"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Try again
                </GlowClickButton>
                <GlowClickButton
                  onClick={triggerComplete}
                  variant="primary"
                  className="rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  Continue
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </GlowClickButton>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Minimal integrated top-right controls matching FlowPath's ceramic aesthetic */}
      <div className="absolute top-5 right-5 sm:top-6 sm:right-6 z-20 flex items-center gap-2.5">
        <GlowClickButton
          onClick={toggleSound}
          variant="ceramic"
          ariaLabel={isMuted ? "Unmute narration audio" : "Mute narration audio"}
          className="rounded-full px-3.5 py-2 text-xs font-medium opacity-90 hover:opacity-100"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#B5492B]" aria-hidden="true" />
              <span>Enable sound</span>
            </>
          ) : (
            <Volume2 className="h-3.5 w-3.5 text-[#6B4E3F]" aria-hidden="true" />
          )}
        </GlowClickButton>

        <GlowClickButton
          onClick={triggerComplete}
          variant="ceramic"
          className="rounded-full px-4 py-2 text-xs sm:text-sm font-semibold opacity-95 hover:opacity-100"
        >
          <span>Continue</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </GlowClickButton>
      </div>

      {/* Whisper-thin integrated story progress line along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 z-20 h-[3px] bg-[#E5CFC0]/50"
      >
        <div
          className="h-full bg-gradient-to-r from-[#C65334] via-[#E07553] to-[#E59A54] transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
}
