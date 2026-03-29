import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  CalendarClock,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Globe,
  Loader2,
  RefreshCw,
  Sparkles,
  Upload,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { AppState } from "../App";

interface Props {
  state: AppState;
  update: (p: Partial<AppState>) => void;
}

const niches = [
  {
    id: "motivation",
    label: "Motivation",
    icon: "🔥",
    color: "from-orange-600 to-red-600",
  },
  {
    id: "gaming",
    label: "Gaming",
    icon: "🎮",
    color: "from-green-600 to-emerald-600",
  },
  {
    id: "ai-tools",
    label: "AI Tools",
    icon: "🤖",
    color: "from-purple-600 to-blue-600",
  },
  {
    id: "story",
    label: "Story",
    icon: "📖",
    color: "from-pink-600 to-rose-600",
  },
  {
    id: "facts",
    label: "Facts",
    icon: "💡",
    color: "from-yellow-500 to-amber-600",
  },
  {
    id: "finance",
    label: "Finance",
    icon: "💰",
    color: "from-green-500 to-teal-600",
  },
  { id: "tech", label: "Tech", icon: "⚡", color: "from-blue-600 to-cyan-600" },
];

const topicsByNiche: Record<string, string[]> = {
  motivation: [
    "10 Morning Habits That Changed My Life",
    "How to Stay Motivated When Everything Falls Apart",
    "The Secret to Unstoppable Discipline",
    "Why 99% of People Never Reach Their Goals",
    "5 Mindset Shifts That Made Me Rich",
  ],
  gaming: [
    "Ultimate Beginner's Guide to Minecraft 2025",
    "10 Hidden Game Mechanics You Didn't Know About",
    "How Pro Gamers Train Their Reflexes",
    "Top 5 Free Games Better Than AAA Titles",
    "The Science Behind Getting Better at FPS Games",
  ],
  "ai-tools": [
    "Top 10 AI Tools That Replace Your Entire Team",
    "I Used AI to Build a $10K/Month Business",
    "ChatGPT vs Gemini vs Claude: The Real Comparison",
    "Free AI Tools That Will Blow Your Mind in 2025",
    "How to Use AI to Make $1000 Per Day Automatically",
  ],
  story: [
    "The True Story of the Man Who Survived 2 Nuclear Bombs",
    "She Was Abandoned at Birth — What Happened Next",
    "The Mystery of the Ship Found Floating With No Crew",
    "He Spent 20 Years in Prison for a Crime He Didn't Do",
    "The Lost City Found Deep in the Amazon Jungle",
  ],
  facts: [
    "50 Mind-Blowing Facts That Will Change How You See the World",
    "The Weirdest Scientific Discoveries of 2024",
    "Facts About Space That Will Make You Uncomfortable",
    "10 Things That Were Invented Completely by Accident",
    "The Human Brain Facts That Scientists Can't Explain",
  ],
  finance: [
    "How I Saved $50,000 in One Year on a Normal Salary",
    "The Stock Market Strategy No One Talks About",
    "Passive Income Ideas That Actually Work in 2025",
    "Why 80% of Lottery Winners Go Broke",
    "The Simple Budget Method That Changed My Life",
  ],
  tech: [
    "The Technology That Will Replace Smartphones by 2030",
    "10 Tech Gadgets Under $50 That Are Actually Useful",
    "How Apple Is Secretly Spying on You Right Now",
    "The Real Reason Tesla Cars Are So Different",
    "Why Every Programmer Should Learn This One Language",
  ],
};

const titleVariants: Record<string, string[]> = {
  motivation: [
    "🔥 These Morning Habits Will Transform Your Life",
    "I Tried These Habits for 30 Days (SHOCKING Results)",
    "The Morning Routine That Made Me Millionaire",
  ],
};

const mockScripts: Record<string, string> = {
  default: `**INTRO**
Hey everyone, welcome back to the channel! Today we're diving into something that could completely change your life. If you've been struggling lately, stick around because this video is for you.

**MAIN CONTENT**
Let's start with the most important point. Studies show that 92% of people never achieve their goals — not because they lack talent, but because they lack the right system.

Here's what actually works:
1. Start small — build momentum before going big
2. Track everything — what gets measured gets improved  
3. Find your why — purpose fuels persistence through obstacles

The science is clear. Habits compound over time. A 1% improvement every day means you're 37x better by the end of the year.

**OUTRO**
That's everything for today! If you found this valuable, smash that like button and subscribe for more. Drop a comment below telling me which tip you'll try first. See you in the next one!`,
};

const templates = [
  {
    id: "motivational",
    label: "Motivational",
    icon: "🔥",
    desc: "Inspiring content",
  },
  { id: "shorts", label: "Shorts", icon: "⚡", desc: "60s vertical video" },
  { id: "story", label: "Story", icon: "📖", desc: "Narrative format" },
  {
    id: "documentary",
    label: "Documentary",
    icon: "🎬",
    desc: "Deep dive style",
  },
];

const pipelineSteps = [
  { id: 1, label: "Script", desc: "Writing your script" },
  { id: 2, label: "AI Voiceover", desc: "Generating voice narration" },
  { id: 3, label: "Stock Footage", desc: "Finding matching clips" },
  { id: 4, label: "Video Assembly", desc: "Combining media" },
  { id: 5, label: "Thumbnail", desc: "AI image generation" },
  { id: 6, label: "SEO Metadata", desc: "Optimizing title & tags" },
];

const languages = [
  "English",
  "Spanish",
  "Hindi",
  "Portuguese",
  "French",
  "German",
  "Japanese",
];

const hashtags = [
  "#motivation",
  "#success",
  "#mindset",
  "#growth",
  "#viral",
  "#trending",
  "#youtube",
  "#fyp",
];

export default function Create({ state, update }: Props) {
  const [loadingTopics, setLoadingTopics] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);
  const [showTitleVariants, setShowTitleVariants] = useState(false);
  const [language, setLanguage] = useState("English");
  const [subtitles, setSubtitles] = useState(true);
  const [pipelineProgress, setPipelineProgress] = useState(0); // step index completed
  const [pipelineRunning, setPipelineRunning] = useState(false);
  const [pipelineCurrentStep, setPipelineCurrentStep] = useState(0);
  const [pipelineDone, setPipelineDone] = useState(false);
  const [scheduleMode, setScheduleMode] = useState<
    "daily" | "weekly" | "custom"
  >("daily");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [currentStepBarProgress, setCurrentStepBarProgress] = useState(0);

  const step = state.createStep;
  const selectedNiche = state.selectedNiche;
  const selectedTopic = state.selectedTopic;

  // Auto-run pipeline if triggered from dashboard
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (
      state.autoRunPipeline &&
      step === 4 &&
      !pipelineRunning &&
      !pipelineDone
    ) {
      update({ autoRunPipeline: false });
      runPipeline();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.autoRunPipeline, step]);

  const runPipeline = () => {
    setPipelineRunning(true);
    setPipelineCurrentStep(1);
    setPipelineProgress(0);
    setPipelineDone(false);
    setCurrentStepBarProgress(0);
  };

  // Animate pipeline progress
  useEffect(() => {
    if (!pipelineRunning) return;
    if (pipelineCurrentStep === 0) return;
    if (pipelineCurrentStep > pipelineSteps.length) {
      setPipelineRunning(false);
      setPipelineDone(true);
      return;
    }

    setCurrentStepBarProgress(0);
    let bar = 0;
    const barInterval = setInterval(() => {
      bar += 5;
      setCurrentStepBarProgress(Math.min(bar, 100));
      if (bar >= 100) {
        clearInterval(barInterval);
        setPipelineProgress((prev) => {
          const next = prev + 1;
          setTimeout(() => {
            setPipelineCurrentStep((s) => s + 1);
          }, 300);
          return next;
        });
      }
    }, 60);

    return () => clearInterval(barInterval);
  }, [pipelineCurrentStep, pipelineRunning]);

  const generateTopics = () => {
    setLoadingTopics(true);
    setTopics([]);
    setTimeout(() => {
      setTopics(topicsByNiche[selectedNiche] || topicsByNiche.motivation);
      setLoadingTopics(false);
    }, 1500);
  };

  const goNext = () => update({ createStep: step + 1 });
  const goBack = () => update({ createStep: step - 1 });
  const goToStep = (s: number) => update({ createStep: s });

  const currentNiche = niches.find((n) => n.id === selectedNiche);

  const slideVariants = {
    enter: { opacity: 0, x: 30 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -30 },
  };

  return (
    <div className="flex flex-col" data-ocid="create.page">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-12 pb-4">
        {step > 1 && (
          <button
            type="button"
            onClick={goBack}
            className="w-9 h-9 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            data-ocid="create.back.button"
          >
            <ChevronLeft className="w-4 h-4 text-white" />
          </button>
        )}
        <div className="flex-1">
          <h1 className="text-lg font-bold text-white">Create Video</h1>
          <div className="flex gap-1 mt-1.5">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className="h-1 flex-1 rounded-full transition-all duration-500"
                style={{
                  background:
                    s <= step
                      ? "linear-gradient(90deg, #7c3aed, #06b6d4)"
                      : "rgba(255,255,255,0.08)",
                }}
              />
            ))}
          </div>
        </div>
        <span className="text-xs font-medium" style={{ color: "#64748b" }}>
          Step {Math.min(step, 4)}/4
        </span>
      </div>

      {/* Steps */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.25 }}
          className="flex-1 px-5 pb-4"
        >
          {/* Step 1: Niche */}
          {step === 1 && (
            <div>
              <p className="text-base font-semibold text-white mb-1">
                Choose Your Niche
              </p>
              <p className="text-xs mb-5" style={{ color: "#64748b" }}>
                Select the content category for your video
              </p>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {niches.map((niche) => (
                  <button
                    type="button"
                    key={niche.id}
                    onClick={() => update({ selectedNiche: niche.id })}
                    className="relative rounded-2xl p-4 text-left transition-all duration-200 active:scale-95"
                    style={{
                      background:
                        selectedNiche === niche.id
                          ? "rgba(124,58,237,0.15)"
                          : "#12121e",
                      border:
                        selectedNiche === niche.id
                          ? "1px solid rgba(168,85,247,0.5)"
                          : "1px solid rgba(255,255,255,0.06)",
                      boxShadow:
                        selectedNiche === niche.id
                          ? "0 0 16px rgba(124,58,237,0.2)"
                          : "none",
                    }}
                    data-ocid="create.niche.toggle"
                  >
                    <span className="text-2xl block mb-2">{niche.icon}</span>
                    <span className="text-sm font-semibold text-white">
                      {niche.label}
                    </span>
                    {selectedNiche === niche.id && (
                      <div
                        className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center"
                        style={{
                          background:
                            "linear-gradient(135deg, #7c3aed, #06b6d4)",
                        }}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={goNext}
                disabled={!selectedNiche}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all glow-btn disabled:opacity-40 disabled:glow-btn-none"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)",
                }}
                data-ocid="create.step1.primary_button"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 2: Topics */}
          {step === 2 && (
            <div>
              <p className="text-base font-semibold text-white mb-1">
                AI Topic Generator
              </p>
              {currentNiche && (
                <span
                  className="inline-flex items-center gap-1 text-xs px-3 py-1 rounded-full mb-4"
                  style={{
                    background: "rgba(124,58,237,0.15)",
                    color: "#a855f7",
                    border: "1px solid rgba(168,85,247,0.3)",
                  }}
                >
                  {currentNiche.icon} {currentNiche.label}
                </span>
              )}

              <button
                type="button"
                onClick={generateTopics}
                disabled={loadingTopics}
                className="w-full py-3 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 mb-4 transition-all"
                style={{
                  background: "rgba(124,58,237,0.2)",
                  border: "1px solid rgba(168,85,247,0.3)",
                }}
                data-ocid="create.generate_topics.button"
              >
                {loadingTopics ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" /> Generate Topics
                  </>
                )}
              </button>

              {topics.length > 0 && (
                <>
                  <div className="flex flex-col gap-2 mb-4">
                    {topics.map((topic, ti) => (
                      <motion.button
                        key={topic}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: ti * 0.08 }}
                        onClick={() => update({ selectedTopic: topic })}
                        className="text-left p-3 rounded-2xl transition-all"
                        style={{
                          background:
                            selectedTopic === topic
                              ? "rgba(124,58,237,0.15)"
                              : "#12121e",
                          border:
                            selectedTopic === topic
                              ? "1px solid rgba(168,85,247,0.5)"
                              : "1px solid rgba(255,255,255,0.06)",
                        }}
                        data-ocid={`create.topic.item.${ti + 1}`}
                      >
                        <p className="text-sm text-white font-medium">
                          {topic}
                        </p>
                      </motion.button>
                    ))}
                  </div>

                  <div
                    className="flex items-center justify-between mb-3 p-3 rounded-2xl"
                    style={{
                      background: "#12121e",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4" style={{ color: "#f59e0b" }} />
                      <span className="text-sm text-white">
                        Viral Title Generator
                      </span>
                    </div>
                    <Switch
                      checked={showTitleVariants}
                      onCheckedChange={setShowTitleVariants}
                      data-ocid="create.viral_title.toggle"
                    />
                  </div>

                  {showTitleVariants && selectedTopic && (
                    <div className="mb-4 flex flex-col gap-2">
                      {(
                        titleVariants[selectedNiche] || [
                          `🔥 ${selectedTopic}`,
                          `You Won't Believe This: ${selectedTopic}`,
                          `The Truth About ${selectedTopic.split(" ").slice(0, 4).join(" ")}...`,
                        ]
                      ).map((t) => (
                        <div
                          key={t}
                          className="p-2 rounded-xl text-xs"
                          style={{
                            background: "rgba(6,182,212,0.08)",
                            border: "1px solid rgba(6,182,212,0.2)",
                            color: "#06b6d4",
                          }}
                        >
                          {t}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              <div className="mb-4">
                <span
                  className="text-xs font-medium mb-2 flex items-center gap-1.5 block"
                  style={{ color: "#94a3b8" }}
                >
                  <Globe className="w-3.5 h-3.5" /> Video Language
                </span>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger
                    className="w-full rounded-xl"
                    style={{
                      background: "#12121e",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#fff",
                    }}
                    data-ocid="create.language.select"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    style={{
                      background: "#1a1a2e",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {languages.map((l) => (
                      <SelectItem key={l} value={l} style={{ color: "#fff" }}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <button
                type="button"
                onClick={goNext}
                disabled={!selectedTopic}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all glow-btn disabled:opacity-40"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)",
                }}
                data-ocid="create.step2.primary_button"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 3: Script */}
          {step === 3 && (
            <div>
              <p className="text-base font-semibold text-white mb-1">
                Script &amp; Video Config
              </p>
              {selectedTopic && (
                <p
                  className="text-xs mb-4 line-clamp-2"
                  style={{ color: "#64748b" }}
                >
                  {selectedTopic}
                </p>
              )}

              {/* Script preview */}
              <div
                className="rounded-2xl p-4 mb-4"
                style={{
                  background: "#12121e",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                data-ocid="create.script.panel"
              >
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-xs font-semibold"
                    style={{ color: "#94a3b8" }}
                  >
                    Generated Script
                  </span>
                  <button
                    type="button"
                    className="text-xs flex items-center gap-1"
                    style={{ color: "#a855f7" }}
                    data-ocid="create.regenerate_script.button"
                  >
                    <RefreshCw className="w-3 h-3" /> Regenerate
                  </button>
                </div>
                <div
                  className="text-xs leading-relaxed whitespace-pre-line max-h-48 overflow-y-auto"
                  style={{ color: "#94a3b8" }}
                >
                  {mockScripts.default}
                </div>
              </div>

              {/* Template selector */}
              <p
                className="text-xs font-semibold mb-2"
                style={{ color: "#94a3b8" }}
              >
                Video Template
              </p>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {templates.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => update({ selectedTemplate: t.id })}
                    className="p-3 rounded-2xl text-left transition-all"
                    style={{
                      background:
                        state.selectedTemplate === t.id
                          ? "rgba(124,58,237,0.15)"
                          : "#12121e",
                      border:
                        state.selectedTemplate === t.id
                          ? "1px solid rgba(168,85,247,0.5)"
                          : "1px solid rgba(255,255,255,0.06)",
                    }}
                    data-ocid="create.template.toggle"
                  >
                    <span className="text-xl block mb-1">{t.icon}</span>
                    <span className="text-sm font-semibold text-white">
                      {t.label}
                    </span>
                    <span
                      className="text-[10px] block mt-0.5"
                      style={{ color: "#64748b" }}
                    >
                      {t.desc}
                    </span>
                  </button>
                ))}
              </div>

              {/* Subtitles toggle */}
              <div
                className="flex items-center justify-between p-3 rounded-2xl mb-5"
                style={{
                  background: "#12121e",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
              >
                <span className="text-sm text-white">Auto Subtitles</span>
                <Switch
                  checked={subtitles}
                  onCheckedChange={setSubtitles}
                  data-ocid="create.subtitles.switch"
                />
              </div>

              <button
                type="button"
                onClick={goNext}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 transition-all glow-btn"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)",
                }}
                data-ocid="create.step3.primary_button"
              >
                Start AI Generation <Sparkles className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Step 4: Pipeline */}
          {step === 4 && (
            <div>
              <p className="text-base font-semibold text-white mb-1">
                AI Generation
              </p>
              <p className="text-xs mb-5" style={{ color: "#64748b" }}>
                Sit back while AI creates your video
              </p>

              {!pipelineRunning && !pipelineDone && (
                <button
                  type="button"
                  onClick={runPipeline}
                  className="w-full py-3 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 mb-5 transition-all"
                  style={{
                    background: "rgba(124,58,237,0.2)",
                    border: "1px solid rgba(168,85,247,0.3)",
                  }}
                  data-ocid="create.start_pipeline.button"
                >
                  <Sparkles className="w-4 h-4" /> Start Generation
                </button>
              )}

              {/* Pipeline steps */}
              <div className="flex flex-col gap-3 mb-5">
                {pipelineSteps.map((ps, i) => {
                  const done = pipelineProgress > i;
                  const active =
                    pipelineCurrentStep === i + 1 && pipelineRunning;

                  return (
                    <motion.div
                      key={ps.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-3 p-3 rounded-2xl transition-all"
                      style={{
                        background: done
                          ? "rgba(34,197,94,0.06)"
                          : active
                            ? "rgba(124,58,237,0.1)"
                            : "#12121e",
                        border: done
                          ? "1px solid rgba(34,197,94,0.2)"
                          : active
                            ? "1px solid rgba(168,85,247,0.3)"
                            : "1px solid rgba(255,255,255,0.05)",
                      }}
                      data-ocid={`create.pipeline.item.${i + 1}`}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: done
                            ? "rgba(34,197,94,0.2)"
                            : active
                              ? "rgba(124,58,237,0.2)"
                              : "rgba(255,255,255,0.05)",
                        }}
                      >
                        {done ? (
                          <Check
                            className="w-4 h-4"
                            style={{ color: "#22c55e" }}
                          />
                        ) : active ? (
                          <Loader2
                            className="w-4 h-4 animate-spin"
                            style={{ color: "#a855f7" }}
                          />
                        ) : (
                          <span
                            className="text-xs font-bold"
                            style={{ color: "#374151" }}
                          >
                            {ps.id}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className="text-sm font-medium"
                          style={{
                            color: done
                              ? "#22c55e"
                              : active
                                ? "#fff"
                                : "#374151",
                          }}
                        >
                          {ps.label}
                        </p>
                        {active && (
                          <div
                            className="mt-1.5 h-1 rounded-full overflow-hidden"
                            style={{ background: "rgba(255,255,255,0.08)" }}
                          >
                            <motion.div
                              className="h-full rounded-full"
                              style={{
                                width: `${currentStepBarProgress}%`,
                                background:
                                  "linear-gradient(90deg, #7c3aed, #06b6d4)",
                              }}
                            />
                          </div>
                        )}
                        {!active && (
                          <p
                            className="text-[10px] mt-0.5"
                            style={{ color: "#374151" }}
                          >
                            {ps.desc}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Done state */}
              {pipelineDone && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className="rounded-2xl p-4 mb-4"
                    style={{
                      background: "rgba(34,197,94,0.06)",
                      border: "1px solid rgba(34,197,94,0.2)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Check className="w-5 h-5" style={{ color: "#22c55e" }} />
                      <span
                        className="text-sm font-bold"
                        style={{ color: "#22c55e" }}
                      >
                        Ready to Upload!
                      </span>
                    </div>
                    <div
                      className="rounded-xl overflow-hidden mb-3"
                      style={{ aspectRatio: "16/9" }}
                    >
                      <img
                        src="/assets/generated/thumb-motivation.dim_320x180.jpg"
                        alt="Thumbnail"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <p className="text-sm font-semibold text-white mb-1">
                      {selectedTopic || "AI-Generated YouTube Video"}
                    </p>
                    <p className="text-xs mb-3" style={{ color: "#64748b" }}>
                      Unlock your potential with these proven strategies.
                      Subscribe for daily motivation! #motivation #success
                      #mindset
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{
                            background: "rgba(6,182,212,0.1)",
                            color: "#06b6d4",
                            border: "1px solid rgba(6,182,212,0.2)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        toast.success("Video uploaded to YouTube! 🎉");
                        update({
                          createStep: 1,
                          selectedNiche: "",
                          selectedTopic: "",
                        });
                        setPipelineDone(false);
                        setPipelineProgress(0);
                        setPipelineCurrentStep(0);
                      }}
                      className="flex-1 py-3.5 rounded-2xl font-bold text-white flex items-center justify-center gap-2 glow-btn transition-all active:scale-95"
                      style={{
                        background:
                          "linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)",
                      }}
                      data-ocid="create.upload_now.primary_button"
                    >
                      <Upload className="w-4 h-4" /> Upload Now
                    </button>
                    <button
                      type="button"
                      onClick={() => goToStep(5)}
                      className="flex-1 py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                      style={{
                        background: "#12121e",
                        border: "1px solid rgba(255,255,255,0.1)",
                        color: "#94a3b8",
                      }}
                      data-ocid="create.schedule.secondary_button"
                    >
                      <CalendarClock className="w-4 h-4" /> Schedule
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}

          {/* Step 5: Schedule */}
          {step === 5 && (
            <div>
              <p className="text-base font-semibold text-white mb-1">
                Schedule Video
              </p>
              <p className="text-xs mb-5" style={{ color: "#64748b" }}>
                Choose when to publish automatically
              </p>

              <p
                className="text-xs font-semibold mb-2"
                style={{ color: "#94a3b8" }}
              >
                Frequency
              </p>
              <div className="grid grid-cols-3 gap-2 mb-5">
                {(["daily", "weekly", "custom"] as const).map((freq) => (
                  <button
                    type="button"
                    key={freq}
                    onClick={() => setScheduleMode(freq)}
                    className="py-3 rounded-2xl text-sm font-semibold capitalize transition-all"
                    style={{
                      background:
                        scheduleMode === freq
                          ? "rgba(124,58,237,0.2)"
                          : "#12121e",
                      border:
                        scheduleMode === freq
                          ? "1px solid rgba(168,85,247,0.5)"
                          : "1px solid rgba(255,255,255,0.06)",
                      color: scheduleMode === freq ? "#a855f7" : "#64748b",
                    }}
                    data-ocid={`create.schedule.${freq}.toggle`}
                  >
                    {freq}
                  </button>
                ))}
              </div>

              <p
                className="text-xs font-semibold mb-2"
                style={{ color: "#94a3b8" }}
              >
                Publish Time
              </p>
              <div
                className="flex items-center gap-2 p-3 rounded-2xl mb-6"
                style={{
                  background: "#12121e",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <Clock className="w-4 h-4" style={{ color: "#a855f7" }} />
                <input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="bg-transparent text-white text-sm outline-none flex-1"
                  data-ocid="create.schedule_time.input"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  toast.success(`Video scheduled ${scheduleMode}! ✅`);
                  update({
                    createStep: 1,
                    selectedNiche: "",
                    selectedTopic: "",
                  });
                  setPipelineDone(false);
                  setPipelineProgress(0);
                  setPipelineCurrentStep(0);
                }}
                className="w-full py-4 rounded-2xl font-bold text-white flex items-center justify-center gap-2 glow-btn transition-all"
                style={{
                  background:
                    "linear-gradient(135deg, #7c3aed, #2563eb, #06b6d4)",
                }}
                data-ocid="create.confirm_schedule.primary_button"
              >
                <CalendarClock className="w-4 h-4" /> Confirm Schedule
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
