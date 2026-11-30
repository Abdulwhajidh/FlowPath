import {
  ArrowRight,
  Check,
  FileText,
  HelpCircle,
  Keyboard,
  Mic,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import {
  EXAMPLE_TRACKMATE_INPUT,
  FLOWPATH_FORMATS,
  extractCommandBoundary,
} from "../utils/flowpathEngine";
import {
  AnalyzingBlocksArtwork,
  BotanicalHillsArtwork,
  FlowPathLeafMark,
  FlowPathWaveEmblem,
} from "./FlowPathArtwork";
import { GlowClickButton, Tilt3DCard } from "./Interactive3D";
import { LivingMicStage } from "./LivingMicStage";

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface VoiceDashboardProps {
  initialText?: string;
  errorBanner?: string | null;
  onClearErrorBanner: () => void;
  onBackToInstructions: () => void;
  onSubmitSpeech: (rawSpeechText: string) => void;
}

interface SampleOption {
  id: string;
  title: string;
  subtitle: string;
  text: string;
}

const SAMPLE_OPTIONS: SampleOption[] = [
  {
    id: "deposit-return",
    title: "Turn into deposit return checklist",
    subtitle: "Room handover & refund steps (~100 words)",
    text: "Before moving out of my hostel room this Friday, I need to pack all my books, clear every shelf and desk drawer, wipe down the study table, and bag all remaining trash. I also need to unplug the mini fridge, take timestamped photos of the walls, window, and door, and lock the balcony latch. After inspecting the room, I must return both the room key and mailbox key to the warden office, collect a signed handover slip, submit the security deposit return form at the housing desk, and check my bank account next week for the refund. FlowPath into a checklist.",
  },
  {
    id: "resume-bullet",
    title: "Turn into résumé bullet",
    subtitle: "TrackMate deadline tracker (~100 words)",
    text: EXAMPLE_TRACKMATE_INPUT,
  },
  {
    id: "bullet-points",
    title: "Turn into bullet points",
    subtitle: "Campus sustainability drive outline (~100 words)",
    text: "I led a campus sustainability initiative because single-use plastic and unused stationery were piling up across hostel blocks at the end of every semester. We partnered with the student association and dorm coordinators to set up collection bins in six residence halls and host two weekend repair workshops. I organized campus outreach, designed the weekly announcement schedule, and coordinated student volunteers across every floor. Together, we collected over 1,200 reusable notebooks, bottles, and study supplies for incoming freshmen and doubled total student participation compared to the previous year. FlowPath into a presentation outline.",
  },
  {
    id: "formal-email",
    title: "Turn into email",
    subtitle: "Lab attendance prototype update (~100 words)",
    text: "I completed the initial prototype for our automated lab attendance tool using campus QR scans because paper sign-in sheets were delaying the start of every morning lecture by fifteen minutes. The prototype verifies each student ID at the door, records arrival timestamps cleanly, prevents duplicate check-ins from shared links, and exports a clean attendance summary right after class ends. Running a local classroom trial showed how smoothly students moved through the entrance without forming long hallway queues. I would appreciate ten minutes this week to demonstrate the workflow and confirm next steps for a department pilot. FlowPath into a formal email.",
  },
  {
    id: "github-readme",
    title: "Turn into GitHub README",
    subtitle: "StudySpot library seat finder (~100 words)",
    text: "I built StudySpot because students waste twenty minutes walking across four library floors looking for open desks with working power outlets during finals week. StudySpot lets peers report quiet zones, available tables, and power outlet access in real time from their phones. Each floor card organizes seating density and noise levels clearly so anyone can check conditions before leaving their dorm. Students can also mark when a busy table frees up after a group study session ends, helping classmates find focus spaces faster without wandering around crowded hallways. FlowPath into a GitHub README.",
  },
];

function getSpeechRecognitionCtor(): (new () => SpeechRecognitionLike) | null {
  if (typeof window === "undefined") return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  };
  return win.SpeechRecognition || win.webkitSpeechRecognition || null;
}

export function VoiceDashboard({
  initialText = "",
  errorBanner,
  onClearErrorBanner,
  onBackToInstructions,
  onSubmitSpeech,
}: VoiceDashboardProps) {
  const speechSupported = Boolean(getSpeechRecognitionCtor());

  const [isListening, setIsListening] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState(initialText);
  const [interimTranscript, setInterimTranscript] = useState("");
  const [showHelp, setShowHelp] = useState(false);
  const [showSampleBox, setShowSampleBox] = useState(false);
  const [micWarning, setMicWarning] = useState<string | null>(null);
  const [voiceEnergy, setVoiceEnergy] = useState(0);
  const [audioBands, setAudioBands] = useState<number[]>(() => Array(16).fill(0));
  const [transcriptPulseKey, setTranscriptPulseKey] = useState(0);
  const [micClickBurstKey, setMicClickBurstKey] = useState(0);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const finalBufferRef = useRef(initialText);
  const interimBufferRef = useRef("");
  const manualStopRef = useRef(false);
  const audioStreamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const textBoxRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    setLiveTranscript(initialText);
    finalBufferRef.current = initialText;
  }, [initialText]);

  useEffect(() => {
    return () => {
      cleanupAudioVisuals();
      if (recognitionRef.current) {
        manualStopRef.current = true;
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore cleanup
        }
      }
    };
  }, []);

  const cleanupAudioVisuals = () => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (audioStreamRef.current) {
      audioStreamRef.current.getTracks().forEach((track) => track.stop());
      audioStreamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setVoiceEnergy(0);
    setAudioBands(Array(16).fill(0));
    setTranscriptPulseKey(0);
  };

  const startSubtleLevelMeter = async () => {
    if (!navigator.mediaDevices?.getUserMedia) return;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioStreamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        const bands: number[] = [];
        for (let i = 0; i < data.length; i++) {
          sum += data[i];
          if (i < 16) {
            bands.push(Math.min(1, (data[i] / 255) * 1.65));
          }
        }
        const avg = sum / data.length / 255;
        setVoiceEnergy(Math.min(1, avg * 2.5));
        setAudioBands(bands);
        animFrameRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      // SpeechRecognition continues independently
    }
  };

  const submitRawSpeech = (rawText: string) => {
    const normalized = rawText.trim();
    onClearErrorBanner();
    setMicWarning(null);
    setLiveTranscript(normalized);
    finalBufferRef.current = normalized;
    onSubmitSpeech(normalized);
  };

  const finalizeListening = () => {
    setIsListening(false);
    cleanupAudioVisuals();
    const combined = [finalBufferRef.current.trim(), interimBufferRef.current.trim()]
      .filter(Boolean)
      .join(" ")
      .trim();

    setInterimTranscript("");
    interimBufferRef.current = "";

    if (combined) {
      submitRawSpeech(combined);
    }
  };

  const handleToggleMicrophone = () => {
    setMicClickBurstKey((k) => k + 1);
    setShowSampleBox(false);
    onClearErrorBanner();
    setMicWarning(null);

    if (isListening) {
      manualStopRef.current = true;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          finalizeListening();
        }
      } else {
        finalizeListening();
      }
      return;
    }

    const SpeechCtor = getSpeechRecognitionCtor();
    if (!SpeechCtor) {
      focusThoughtBox();
      return;
    }

    try {
      manualStopRef.current = false;
      finalBufferRef.current = "";
      interimBufferRef.current = "";
      setLiveTranscript("");
      setInterimTranscript("");

      const recognition = new SpeechCtor();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "en-US";

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let finalText = "";
        let interimText = "";
        for (let i = 0; i < event.results.length; i++) {
          const piece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalText += piece + " ";
          } else {
            interimText += piece + " ";
          }
        }
        finalBufferRef.current = finalText.trim();
        interimBufferRef.current = interimText.trim();
        setLiveTranscript(finalBufferRef.current);
        setInterimTranscript(interimBufferRef.current);
        setTranscriptPulseKey((k) => k + 1);
      };

      recognition.onerror = (event: SpeechRecognitionErrorEventLike) => {
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setMicWarning(
            "Microphone permission was declined. Allow microphone access in your browser or type your thought below."
          );
        } else if (event.error === "no-speech") {
          setMicWarning("No speech was detected. Tap to speak again or type below.");
        } else if (event.error !== "aborted") {
          setMicWarning("Speech recognition paused unexpectedly. You can finish by typing below.");
        }
        setIsListening(false);
        cleanupAudioVisuals();
      };

      recognition.onend = () => {
        if (manualStopRef.current || finalBufferRef.current || interimBufferRef.current) {
          finalizeListening();
        } else {
          setIsListening(false);
          cleanupAudioVisuals();
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
      startSubtleLevelMeter();
    } catch {
      setMicWarning("Could not start browser speech recognition. You can type your thought below.");
      setIsListening(false);
    }
  };

  const handleSelectSample = (sample: SampleOption) => {
    onClearErrorBanner();
    setMicWarning(null);
    setLiveTranscript(sample.text);
    finalBufferRef.current = sample.text;
    setShowSampleBox(false);
    setShowHelp(false);
    window.setTimeout(() => {
      textBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      textBoxRef.current?.focus();
    }, 80);
  };

  const focusThoughtBox = () => {
    window.setTimeout(() => {
      textBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      textBoxRef.current?.focus();
    }, 60);
  };

  const handleTextSubmit = () => {
    const currentInput = textBoxRef.current ? textBoxRef.current.value : liveTranscript;
    submitRawSpeech(currentInput);
  };

  const combinedDisplayTranscript = [liveTranscript, interimTranscript].filter(Boolean).join(" ");
  const commandPreview = extractCommandBoundary(combinedDisplayTranscript);
  const detectedFlowHint = commandPreview.hasTrigger
    ? commandPreview.detectedCommand
    : "FlowPath into a résumé bullet";

  return (
    <div className="relative z-10 min-h-screen flex flex-col">
      {/* Clean Header without Alex Chen student chip */}
      <header className="w-full max-w-[1320px] mx-auto px-6 pt-5 pb-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 shrink-0">
          <FlowPathLeafMark className="w-7 h-7" />
          <div>
            <span className="font-serif-display text-2xl font-semibold text-[#2F1B12] block leading-none">
              FlowPath
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#8A6A58] font-medium">
              Ideas to action
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <GlowClickButton
            onClick={onBackToInstructions}
            variant="ceramic"
            className="rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap"
          >
            Back to instructions
          </GlowClickButton>

          <GlowClickButton
            onClick={focusThoughtBox}
            variant="ceramic"
            className="hidden sm:inline-flex rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium whitespace-nowrap"
          >
            <Keyboard className="h-3.5 w-3.5" aria-hidden="true" />
            Type instead
          </GlowClickButton>

          <GlowClickButton
            ariaLabel={showHelp ? "Close command guide" : "Open command guide"}
            onClick={() => setShowHelp((prev) => !prev)}
            variant="ceramic"
            className="h-9 w-9 rounded-full p-0 flex items-center justify-center shrink-0"
          >
            {showHelp ? <X className="h-4 w-4" /> : <HelpCircle className="h-4 w-4" />}
          </GlowClickButton>
        </div>
      </header>

      {/* Main Layout */}
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-6 py-4 sm:py-6 flex flex-col justify-between gap-6">
        {/* Command Help Popover */}
        <AnimatePresence>
          {showHelp && (
            <motion.aside
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              className="paper-card max-w-2xl mx-auto w-full rounded-2xl p-5 space-y-3"
              aria-label="Supported FlowPath commands"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif-display text-base font-semibold text-[#2F1B12]">
                  Spoken FlowPath commands
                </h2>
                <button
                  type="button"
                  onClick={() => setShowHelp(false)}
                  className="text-xs font-medium text-[#8A6A58] hover:text-[#2F1B12] cursor-pointer"
                >
                  Close
                </button>
              </div>
              <p className="text-xs sm:text-sm text-[#6B4E3F]">
                Speak naturally, then end with <strong className="text-[#2F1B12]">“FlowPath into…”</strong>{" "}
                followed by any of these formats:
              </p>
              <div className="flex flex-wrap gap-2">
                {FLOWPATH_FORMATS.map((fmt) => (
                  <GlowClickButton
                    key={fmt.id}
                    variant="ceramic"
                    onClick={() => {
                      const parsed = extractCommandBoundary(liveTranscript);
                      const base =
                        parsed.capturedThought ||
                        "I built TrackMate because students often miss hackathon and placement deadlines. The information is scattered across messages, posters, spreadsheets, and group chats. TrackMate captures those opportunities and recommends what students should do next.";
                      const nextText = `${base} ${fmt.exampleCommand}.`;
                      setLiveTranscript(nextText);
                      finalBufferRef.current = nextText;
                      setShowHelp(false);
                    }}
                    className="rounded-xl px-3 py-1.5 text-xs font-medium"
                  >
                    “{fmt.exampleCommand}”
                  </GlowClickButton>
                ))}
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Browser Compatibility Banner */}
        {!speechSupported && (
          <div
            role="status"
            className="paper-card-soft max-w-xl mx-auto w-full rounded-2xl px-5 py-3 text-center text-sm text-[#6B4E3F]"
          >
            Voice input is not supported in this browser. You can type your thought instead.
          </div>
        )}

        {/* Top / Middle Section: 3D Gyroscope Mic Hero + Dual 3D Cards on Left, Botanical Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Center-Left Voice Hero + Dual 3D Cards */}
          <div className="lg:col-span-8 flex flex-col items-center">
            {/* Status Pill & Main Prompt */}
            <div className="text-center space-y-2.5 mb-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F7DFCE] border border-[#E8C1A8] px-4 py-1 text-xs font-semibold text-[#9C3B20] shadow-[0_6px_16px_-6px_rgba(181,73,43,0.3)]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isListening ? "bg-[#C65334] animate-ping" : "bg-[#D96846]"
                  }`}
                  aria-hidden="true"
                />
                <span aria-live="polite">{isListening ? "Listening…" : "Ready to listen"}</span>
              </div>

              <h1
                className="font-serif-display text-2xl sm:text-3xl font-medium text-[#2F1B12] text-balance"
                style={{ textShadow: "0 8px 20px rgba(74, 38, 22, 0.08)" }}
              >
                Speak about your project, then finish with a FlowPath command
              </h1>
            </div>

            {/* Living 3D Glowing Gyroscope Microphone Core */}
            <div className="relative flex flex-col items-center justify-center my-2 w-full">
              <LivingMicStage
                isListening={isListening}
                speechSupported={speechSupported}
                voiceEnergy={voiceEnergy}
                audioBands={audioBands}
                transcriptPulseKey={transcriptPulseKey}
                clickBurstKey={micClickBurstKey}
                onToggle={handleToggleMicrophone}
              />

              {/* "Try a sample" button + Pop-box with 5 format samples */}
              <div className="relative z-30 mt-3 flex flex-col items-center">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <GlowClickButton
                    onClick={() => setShowSampleBox((prev) => !prev)}
                    variant="ceramic"
                    className="rounded-full px-5 py-1.5 text-xs font-semibold text-[#5A3929]"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#C65334]" aria-hidden="true" />
                    Try a sample
                  </GlowClickButton>

                  <GlowClickButton
                    onClick={focusThoughtBox}
                    variant="ceramic"
                    className="sm:hidden rounded-full px-3.5 py-1.5 text-xs font-medium"
                  >
                    <Keyboard className="h-3 w-3" aria-hidden="true" />
                    Type instead
                  </GlowClickButton>
                </div>

                <AnimatePresence>
                  {showSampleBox && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.96 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      role="dialog"
                      aria-label="Choose a sample thought"
                      className="paper-card mt-3 w-[310px] sm:w-[370px] rounded-2xl p-3.5 text-left shadow-[0_24px_50px_-14px_rgba(74,38,22,0.28)]"
                    >
                      <div className="flex items-center justify-between px-1.5 pb-2 mb-1.5 border-b border-[#EBD8C7]">
                        <span className="text-xs font-semibold text-[#2F1B12]">
                          Pick a sample to paste below
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowSampleBox(false)}
                          aria-label="Close sample list"
                          className="text-[#8A6A58] hover:text-[#2F1B12] p-0.5 cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {SAMPLE_OPTIONS.map((sample) => (
                          <button
                            key={sample.id}
                            type="button"
                            onClick={() => handleSelectSample(sample)}
                            className="w-full text-left rounded-xl px-3 py-2 bg-[#FAF0E4]/70 hover:bg-[#F5DFCC] border border-transparent hover:border-[#E2B799] transition-all cursor-pointer group"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-[#2F1B12] group-hover:text-[#9C3B20]">
                                {sample.title}
                              </span>
                              <ArrowRight
                                className="h-3 w-3 text-[#C65334] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                            <p className="text-[11px] text-[#7B5E4E] mt-0.5 truncate">
                              {sample.subtitle}
                            </p>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Middle Dual-Card 3D Panel */}
            <Tilt3DCard maxTilt={4} className="w-full max-w-xl mt-5">
              <div className="rounded-3xl bg-[#F6E8DA]/80 backdrop-blur-md border border-[#E7CEB8] p-3 grid grid-cols-1 sm:grid-cols-2 gap-3 shadow-[0_20px_42px_-20px_rgba(74,38,22,0.22)]">
                {/* Sub-card 1: Listening / Speech Capture */}
                <div
                  className="paper-card rounded-2xl p-4 flex items-center gap-3.5"
                  style={{ transform: "translateZ(16px)" }}
                >
                  <div
                    className={`h-11 w-11 rounded-full flex items-center justify-center shrink-0 transition-colors shadow-sm ${
                      isListening
                        ? "bg-[#C65334] text-[#FFFDF9] shadow-[0_0_20px_rgba(198,83,52,0.55)]"
                        : "bg-[#F6DCC8] border border-[#E9BEA0] text-[#C65334]"
                    }`}
                  >
                    <Mic className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-serif-display text-lg font-medium text-[#2F1B12]">
                      {isListening
                        ? "Listening…"
                        : combinedDisplayTranscript
                          ? "Speech captured"
                          : "Ready to capture"}
                    </div>
                    <div className="text-xs text-[#7B5E4E] truncate">
                      {isListening
                        ? "Capturing speech input for transcription"
                        : "Your voice shapes what’s next"}
                    </div>
                  </div>
                </div>

                {/* Sub-card 2: Analyzing your format... (3 Stages + Levitating 3D Blocks) */}
                <div
                  className="paper-card rounded-2xl p-4 space-y-2.5"
                  style={{ transform: "translateZ(20px)" }}
                >
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4D2E20]">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#F3DFCE] text-[#B5492B]">
                      <FileText className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>
                      {isListening ? "Waiting for FlowPath command…" : "Analyzing your format…"}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-1 text-center items-start">
                    {[
                      { n: 1, label: "Capture" },
                      { n: 2, label: "Understand command" },
                      { n: 3, label: "Prepare format" },
                    ].map((step) => {
                      const active = isListening ? step.n === 1 : Boolean(combinedDisplayTranscript);
                      return (
                        <div key={step.n} className="flex flex-col items-center gap-1">
                          <span
                            className={`h-5 w-5 rounded-full text-[10px] font-bold flex items-center justify-center transition-shadow ${
                              active
                                ? "bg-[#D96846] text-[#FFFDF9] shadow-[0_0_12px_rgba(217,104,70,0.5)]"
                                : "bg-[#EFE0D2] text-[#7B5E4E]"
                            }`}
                          >
                            {active && !isListening ? <Check className="h-3 w-3" /> : step.n}
                          </span>
                          <span className="text-[10px] leading-tight text-[#6B4E3F]">
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <AnalyzingBlocksArtwork
                    activeStage={isListening ? 1 : combinedDisplayTranscript ? 3 : 0}
                  />
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Companion 3D Card ("A CALMER WAY TO BUILD") */}
          <aside className="lg:col-span-4 hidden lg:block">
            <Tilt3DCard maxTilt={6}>
              <div className="paper-card rounded-[28px] overflow-hidden flex flex-col justify-between">
                <div className="p-7 pb-3 space-y-6" style={{ transform: "translateZ(20px)" }}>
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[#8A6A58]">
                      A calmer way to build
                    </span>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F7E1CE] border border-[#ECCAB0] shadow-[0_8px_18px_-6px_rgba(181,73,43,0.28)]">
                      <FlowPathLeafMark className="w-7 h-7" />
                    </span>
                  </div>

                  <div className="font-serif-display text-[26px] leading-[1.22] text-[#3A2116] space-y-4">
                    <p>
                      Speak
                      <br />
                      your ideas
                    </p>
                    <p>
                      FlowPath
                      <br />
                      organizes
                    </p>
                    <p>
                      You make
                      <br />
                      progress
                    </p>
                  </div>
                </div>

                <div style={{ transform: "translateZ(10px)" }}>
                  <BotanicalHillsArtwork />
                </div>
              </div>
            </Tilt3DCard>
          </aside>
        </div>

        {/* Warning / Error Feedback */}
        {(errorBanner || micWarning) && (
          <div
            role="alert"
            className="paper-card-soft w-full rounded-2xl px-5 py-3.5 text-sm text-[#8F351C] border-[#D96846]/40"
          >
            {errorBanner || micWarning}
          </div>
        )}

        {/* Bottom Wide Card: Big Captured Thought Box + Only FlowPath Symbols Below */}
        <Tilt3DCard maxTilt={2}>
          <section
            aria-label="Your captured thought"
            className="paper-card w-full rounded-[28px] p-5 sm:p-7 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#F5E2D2] text-[#B5492B]">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="font-serif-display text-xl sm:text-2xl font-semibold text-[#2F1B12]">
                  Your captured thought
                </h2>
              </div>

              <div className="flex items-center gap-2.5 text-xs text-[#6B4E3F]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF0E4] border border-[#EAD4C0] px-3 py-1 font-medium text-[#5A3929]">
                  <ArrowRight className="h-3.5 w-3.5 text-[#C65334] shrink-0" aria-hidden="true" />
                  <span>{detectedFlowHint}</span>
                </span>
                {liveTranscript && !isListening && (
                  <button
                    type="button"
                    onClick={() => {
                      setLiveTranscript("");
                      finalBufferRef.current = "";
                      onClearErrorBanner();
                      textBoxRef.current?.focus();
                    }}
                    className="text-xs font-medium text-[#8A6A58] hover:text-[#2F1B12] underline cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {isListening ? (
              <div className="rounded-2xl bg-[#FAF0E4] border border-[#EAD4C0] p-6 sm:p-7 min-h-[260px] sm:min-h-[300px] shadow-inner flex flex-col justify-between gap-4">
                <p className="text-base sm:text-lg leading-[1.7] text-[#2F1B12] whitespace-pre-wrap">
                  {combinedDisplayTranscript || "Listening… speak naturally about your idea, then end with ‘FlowPath into…’"}
                </p>
                <div className="flex justify-center pt-2">
                  <div className="inline-flex items-center gap-2.5 rounded-full bg-[#F5DFCC]/70 border border-[#E7C7AB] px-5 py-2 text-xs font-semibold text-[#8F351C]">
                    <FlowPathWaveEmblem size="sm" animate />
                    <span>FlowPath listening…</span>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleTextSubmit();
                }}
                className="space-y-5"
              >
                <div className="rounded-2xl bg-[#FAF0E4] border border-[#EAD4C0] p-4 sm:p-5 shadow-inner">
                  <textarea
                    ref={textBoxRef}
                    aria-label="Capture your full project thought and FlowPath command"
                    rows={9}
                    value={liveTranscript}
                    onChange={(e) => {
                      setLiveTranscript(e.target.value);
                      finalBufferRef.current = e.target.value;
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                        e.preventDefault();
                        handleTextSubmit();
                      }
                    }}
                    placeholder="Speak using the microphone above, click ‘Try a sample’ to paste a ~100-word example, or write your full thought here ending with e.g. ‘FlowPath into a résumé bullet.’"
                    className="w-full min-h-[260px] sm:min-h-[300px] rounded-xl border border-[#E2C8B3] bg-[#FFFDF9] px-5 py-4 sm:px-6 sm:py-5 text-base sm:text-lg text-[#2F1B12] placeholder:text-[#A48877] focus:border-[#B5492B] focus:ring-4 focus:ring-[#D96846]/15 focus:outline-none leading-[1.7] resize-y transition-shadow"
                  />
                </div>

                {/* Directly below the big text box: ONLY FlowPath symbol trigger */}
                <div className="flex items-center justify-center pt-1">
                  <GlowClickButton
                    type="submit"
                    disabled={isListening}
                    ariaLabel="Flow Path — turn your captured thought into the requested format"
                    variant="primary"
                    className="rounded-full px-8 py-3.5 text-sm sm:text-base font-semibold tracking-wide"
                  >
                    <FlowPathWaveEmblem size="sm" animate={false} />
                    <span>Flow Path</span>
                    <FlowPathLeafMark className="w-4 h-4 brightness-150" />
                  </GlowClickButton>
                </div>
              </form>
            )}
          </section>
        </Tilt3DCard>
      </main>
    </div>
  );
}
