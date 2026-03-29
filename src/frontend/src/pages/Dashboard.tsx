import {
  Activity,
  Bell,
  CheckCircle,
  ChevronRight,
  Clock,
  Eye,
  Play,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import type { AppState } from "../App";

interface Props {
  state: AppState;
  update: (p: Partial<AppState>) => void;
  goToCreate: (autoRun?: boolean) => void;
}

const analytics = [
  {
    label: "Videos",
    value: "24",
    icon: Play,
    color: "#a855f7",
    bg: "rgba(168,85,247,0.12)",
  },
  {
    label: "Total Views",
    value: "1.2M",
    icon: Eye,
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.12)",
  },
  {
    label: "Subscribers",
    value: "+847",
    icon: Users,
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.12)",
  },
  {
    label: "Engagement",
    value: "8.4%",
    icon: Activity,
    color: "#22c55e",
    bg: "rgba(34,197,94,0.12)",
  },
];

const recentVideos = [
  {
    id: 1,
    title: "10 Morning Habits That Changed My Life",
    niche: "Motivation",
    status: "uploaded" as const,
    views: "48.2K",
    thumb: "/assets/generated/thumb-motivation.dim_320x180.jpg",
    date: "2h ago",
  },
  {
    id: 2,
    title: "Top 10 AI Tools You Need in 2025",
    niche: "AI Tools",
    status: "processing" as const,
    views: "—",
    thumb: "/assets/generated/thumb-ai.dim_320x180.jpg",
    date: "5h ago",
  },
  {
    id: 3,
    title: "Ultimate Minecraft Building Guide",
    niche: "Gaming",
    status: "scheduled" as const,
    views: "—",
    thumb: "/assets/generated/thumb-gaming.dim_320x180.jpg",
    date: "Tomorrow 9AM",
  },
];

const niches = [
  "🔥 Motivation",
  "🎮 Gaming",
  "🤖 AI Tools",
  "📖 Story",
  "💡 Facts",
  "💰 Finance",
  "⚡ Tech",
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

export default function Dashboard({ state, goToCreate }: Props) {
  return (
    <div className="flex flex-col" data-ocid="dashboard.page">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-12 pb-4">
        <div>
          <h1 className="text-2xl font-bold gradient-text">AutoTube AI</h1>
          <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>
            AI-Powered Video Creator
          </p>
        </div>
        <button
          type="button"
          className="relative w-10 h-10 rounded-2xl flex items-center justify-center transition-all"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          data-ocid="dashboard.bell.button"
        >
          <Bell className="w-5 h-5" style={{ color: "#94a3b8" }} />
          <span
            className="absolute top-2 right-2 w-2 h-2 rounded-full"
            style={{ background: "#a855f7" }}
          />
        </button>
      </div>

      {/* Welcome / Channel */}
      <div className="px-5 mb-4">
        {state.channelConnected ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-4 flex items-center gap-3"
            style={{
              background: "#12121e",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
              }}
            >
              {state.channelName.charAt(0).toUpperCase() || "Y"}
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {state.channelName || "My Channel"}
              </p>
              <p className="text-xs" style={{ color: "#64748b" }}>
                Channel connected ✓
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl p-4 gradient-border"
            style={{ background: "#12121e" }}
          >
            <p className="text-sm font-medium text-white mb-1">
              Welcome to AutoTube AI 👋
            </p>
            <p className="text-xs mb-3" style={{ color: "#64748b" }}>
              Connect your YouTube channel to get started
            </p>
            <button
              type="button"
              onClick={() => {}}
              className="text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                color: "#fff",
              }}
              data-ocid="dashboard.connect_channel.button"
            >
              Connect Channel <ChevronRight className="w-3 h-3" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Analytics Grid */}
      <div className="px-5 mb-5">
        <h2 className="text-sm font-semibold mb-3" style={{ color: "#94a3b8" }}>
          Analytics Overview
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {analytics.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-2xl p-4 card-glow transition-all"
              style={{
                background: "#12121e",
                border: "1px solid rgba(255,255,255,0.05)",
              }}
              data-ocid="dashboard.analytics.card"
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center mb-3"
                style={{ background: item.bg }}
              >
                <item.icon className="w-4 h-4" style={{ color: item.color }} />
              </div>
              <p className="text-xl font-bold text-white">{item.value}</p>
              <p className="text-xs mt-0.5" style={{ color: "#64748b" }}>
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Quick Create */}
      <div className="px-5 mb-5">
        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          onClick={() => goToCreate(true)}
          className="w-full py-4 rounded-2xl font-bold text-base text-white flex items-center justify-center gap-2 glow-btn transition-all active:scale-95"
          style={{
            background:
              "linear-gradient(135deg, #7c3aed 0%, #2563eb 50%, #06b6d4 100%)",
          }}
          data-ocid="dashboard.generate_upload.primary_button"
        >
          <Sparkles className="w-5 h-5" />
          Generate &amp; Upload Video
        </motion.button>
      </div>

      {/* Recent Videos */}
      <div className="px-5 mb-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold" style={{ color: "#94a3b8" }}>
            Recent Videos
          </h2>
          <button
            type="button"
            className="text-xs"
            style={{ color: "#a855f7" }}
            data-ocid="dashboard.view_all.link"
          >
            View all
          </button>
        </div>
        <div className="flex flex-col gap-3">
          {recentVideos.map((video, i) => {
            const st = statusConfig[video.status];
            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="rounded-2xl overflow-hidden flex gap-3 p-3 card-glow transition-all"
                style={{
                  background: "#12121e",
                  border: "1px solid rgba(255,255,255,0.05)",
                }}
                data-ocid={`dashboard.video.item.${i + 1}`}
              >
                <div className="relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={video.thumb}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "rgba(0,0,0,0.3)" }}
                  >
                    <Play className="w-4 h-4 text-white" fill="white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {video.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span
                      className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: st.bg, color: st.color }}
                    >
                      {st.label}
                    </span>
                    {video.views !== "—" && (
                      <span
                        className="text-[10px] flex items-center gap-0.5"
                        style={{ color: "#64748b" }}
                      >
                        <Eye className="w-2.5 h-2.5" /> {video.views}
                      </span>
                    )}
                  </div>
                  <p
                    className="text-[10px] mt-1 flex items-center gap-1"
                    style={{ color: "#374151" }}
                  >
                    <Clock className="w-2.5 h-2.5" /> {video.date}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Trending Niches */}
      <div className="mb-6">
        <h2
          className="text-sm font-semibold px-5 mb-3"
          style={{ color: "#94a3b8" }}
        >
          Trending Niches
        </h2>
        <div className="flex gap-2 px-5 overflow-x-auto pb-1 no-scrollbar">
          {niches.map((niche) => (
            <button
              type="button"
              key={niche}
              className="flex-shrink-0 text-xs font-medium px-3 py-1.5 rounded-full transition-all"
              style={{
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#94a3b8",
              }}
              data-ocid="dashboard.niche.toggle"
            >
              {niche}
            </button>
          ))}
        </div>
      </div>

      {/* Performance chart placeholder */}
      <div className="px-5 mb-6">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "#12121e",
            border: "1px solid rgba(255,255,255,0.05)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-white">
              Weekly Performance
            </h2>
            <TrendingUp className="w-4 h-4" style={{ color: "#22c55e" }} />
          </div>
          <div className="flex items-end gap-2 h-16">
            {[
              "Mon40",
              "Tue65",
              "Wed45",
              "Thu80",
              "Fri60",
              "Sat90",
              "Sun75",
            ].map((hk, i) => {
              const h = Number.parseInt(hk.replace(/[a-zA-Z]/g, ""));
              return (
                <div
                  key={hk}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background:
                      i === 5
                        ? "linear-gradient(to top, #7c3aed, #06b6d4)"
                        : "rgba(255,255,255,0.08)",
                  }}
                />
              );
            })}
          </div>
          <div className="flex justify-between mt-2">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <span
                key={d}
                className="text-[9px] flex-1 text-center"
                style={{ color: "#374151" }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
