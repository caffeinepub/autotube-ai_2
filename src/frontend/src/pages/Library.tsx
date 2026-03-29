import { Calendar, Eye, FileText, Play, Plus, Search, Tag } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface Props {
  goToCreate: () => void;
}

const videos = [
  {
    id: 1,
    title: "10 Morning Habits That Changed My Life",
    niche: "Motivation",
    status: "uploaded" as const,
    date: "Mar 26, 2025",
    views: "48.2K",
    thumb: "/assets/generated/thumb-motivation.dim_320x180.jpg",
  },
  {
    id: 2,
    title: "Top 10 AI Tools You Need in 2025",
    niche: "AI Tools",
    status: "processing" as const,
    date: "Mar 25, 2025",
    views: "—",
    thumb: "/assets/generated/thumb-ai.dim_320x180.jpg",
  },
  {
    id: 3,
    title: "Ultimate Minecraft Building Guide",
    niche: "Gaming",
    status: "scheduled" as const,
    date: "Mar 28, 2025",
    views: "—",
    thumb: "/assets/generated/thumb-gaming.dim_320x180.jpg",
  },
  {
    id: 4,
    title: "How to Build Passive Income in 2025",
    niche: "Finance",
    status: "uploaded" as const,
    date: "Mar 20, 2025",
    views: "22.1K",
    thumb: "/assets/generated/thumb-motivation.dim_320x180.jpg",
  },
  {
    id: 5,
    title: "5 Tech Gadgets That Blew My Mind",
    niche: "Tech",
    status: "uploaded" as const,
    date: "Mar 18, 2025",
    views: "15.7K",
    thumb: "/assets/generated/thumb-ai.dim_320x180.jpg",
  },
];

const scripts = [
  {
    id: 1,
    title: "The Discipline That Makes Millionaires",
    niche: "Motivation",
    date: "Mar 26, 2025",
    wordCount: 847,
  },
  {
    id: 2,
    title: "ChatGPT vs Gemini vs Claude",
    niche: "AI Tools",
    date: "Mar 25, 2025",
    wordCount: 1204,
  },
  {
    id: 3,
    title: "Secret Gaming Tips Pros Use",
    niche: "Gaming",
    date: "Mar 22, 2025",
    wordCount: 932,
  },
  {
    id: 4,
    title: "Crypto Investing for Beginners",
    niche: "Finance",
    date: "Mar 19, 2025",
    wordCount: 1105,
  },
  {
    id: 5,
    title: "The Future of Technology in 10 Years",
    niche: "Tech",
    date: "Mar 15, 2025",
    wordCount: 1380,
  },
  {
    id: 6,
    title: "The Island That Disappeared",
    niche: "Story",
    date: "Mar 10, 2025",
    wordCount: 1560,
  },
];

const statusConfig = {
  uploaded: { label: "Uploaded", color: "#22c55e", bg: "rgba(34,197,94,0.15)" },
  processing: {
    label: "Processing",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.15)",
  },
  scheduled: {
    label: "Scheduled",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.15)",
  },
};

const nicheColors: Record<string, string> = {
  Motivation: "rgba(249,115,22,0.15)",
  "AI Tools": "rgba(124,58,237,0.15)",
  Gaming: "rgba(34,197,94,0.15)",
  Finance: "rgba(16,185,129,0.15)",
  Tech: "rgba(59,130,246,0.15)",
  Story: "rgba(236,72,153,0.15)",
  Facts: "rgba(245,158,11,0.15)",
};

export default function Library({ goToCreate }: Props) {
  const [activeTab, setActiveTab] = useState<"videos" | "scripts">("videos");
  const [search, setSearch] = useState("");

  const filteredVideos = videos.filter((v) =>
    v.title.toLowerCase().includes(search.toLowerCase()),
  );
  const filteredScripts = scripts.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="flex flex-col" data-ocid="library.page">
      {/* Header */}
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-white mb-1">Library</h1>
        <p className="text-xs" style={{ color: "#64748b" }}>
          Your saved videos &amp; scripts
        </p>
      </div>

      {/* Search */}
      <div className="px-5 mb-4">
        <div
          className="flex items-center gap-2 px-3 py-2.5 rounded-2xl"
          style={{
            background: "#12121e",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <Search className="w-4 h-4" style={{ color: "#64748b" }} />
          <input
            type="text"
            placeholder="Search videos &amp; scripts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent text-sm text-white outline-none flex-1 placeholder:text-[#374151]"
            data-ocid="library.search_input"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mb-4">
        <div
          className="flex gap-1 p-1 rounded-2xl"
          style={{ background: "#12121e" }}
        >
          {["videos", "scripts"].map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => setActiveTab(t as "videos" | "scripts")}
              className="flex-1 py-2 rounded-xl text-sm font-semibold capitalize transition-all"
              style={{
                background:
                  activeTab === t
                    ? "linear-gradient(135deg, #7c3aed, #2563eb)"
                    : "transparent",
                color: activeTab === t ? "#fff" : "#64748b",
              }}
              data-ocid={`library.${t}.tab`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pb-4">
        {activeTab === "videos" && (
          <div className="flex flex-col gap-3">
            {filteredVideos.length === 0 ? (
              <div
                className="text-center py-12"
                data-ocid="library.videos.empty_state"
              >
                <p style={{ color: "#374151" }}>No videos found</p>
              </div>
            ) : (
              filteredVideos.map((video, i) => {
                const st = statusConfig[video.status];
                return (
                  <motion.div
                    key={video.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="rounded-2xl overflow-hidden"
                    style={{
                      background: "#12121e",
                      border: "1px solid rgba(255,255,255,0.05)",
                    }}
                    data-ocid={`library.video.item.${i + 1}`}
                  >
                    <div className="relative" style={{ aspectRatio: "16/9" }}>
                      <img
                        src={video.thumb}
                        alt={video.title}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{ background: "rgba(0,0,0,0.35)" }}
                      >
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{
                            background: "rgba(255,255,255,0.15)",
                            backdropFilter: "blur(4px)",
                          }}
                        >
                          <Play className="w-5 h-5 text-white" fill="white" />
                        </div>
                      </div>
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-semibold text-white mb-2">
                        {video.title}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ background: st.bg, color: st.color }}
                          >
                            {st.label}
                          </span>
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-full"
                            style={{
                              background:
                                nicheColors[video.niche] ||
                                "rgba(255,255,255,0.08)",
                              color: "#94a3b8",
                            }}
                          >
                            <Tag className="w-2.5 h-2.5 inline mr-0.5" />
                            {video.niche}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {video.views !== "—" && (
                            <span
                              className="text-[10px] flex items-center gap-0.5"
                              style={{ color: "#64748b" }}
                            >
                              <Eye className="w-2.5 h-2.5" />
                              {video.views}
                            </span>
                          )}
                          <span
                            className="text-[10px] flex items-center gap-0.5"
                            style={{ color: "#374151" }}
                          >
                            <Calendar className="w-2.5 h-2.5" />
                            {video.date}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>
        )}

        {activeTab === "scripts" && (
          <div className="flex flex-col gap-3">
            {filteredScripts.length === 0 ? (
              <div
                className="text-center py-12"
                data-ocid="library.scripts.empty_state"
              >
                <p style={{ color: "#374151" }}>No scripts found</p>
              </div>
            ) : (
              filteredScripts.map((script, i) => (
                <motion.div
                  key={script.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="rounded-2xl p-3"
                  style={{
                    background: "#12121e",
                    border: "1px solid rgba(255,255,255,0.05)",
                  }}
                  data-ocid={`library.script.item.${i + 1}`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(124,58,237,0.15)" }}
                    >
                      <FileText
                        className="w-5 h-5"
                        style={{ color: "#a855f7" }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white">
                        {script.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{
                            background:
                              nicheColors[script.niche] ||
                              "rgba(255,255,255,0.08)",
                            color: "#94a3b8",
                          }}
                        >
                          {script.niche}
                        </span>
                        <span
                          className="text-[10px]"
                          style={{ color: "#374151" }}
                        >
                          {script.wordCount} words
                        </span>
                        <span
                          className="text-[10px]"
                          style={{ color: "#374151" }}
                        >
                          {script.date}
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-xs font-semibold px-3 py-1.5 rounded-full flex-shrink-0"
                      style={{
                        background: "rgba(124,58,237,0.15)",
                        color: "#a855f7",
                        border: "1px solid rgba(168,85,247,0.3)",
                      }}
                      data-ocid="library.use_script.button"
                    >
                      Use
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        type="button"
        onClick={goToCreate}
        className="fixed bottom-24 right-4 w-14 h-14 rounded-full flex items-center justify-center shadow-glow glow-btn transition-all active:scale-90 z-40"
        style={{
          background: "linear-gradient(135deg, #7c3aed, #2563eb)",
          maxWidth: "calc(430px - 1rem)",
        }}
        data-ocid="library.create.primary_button"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
