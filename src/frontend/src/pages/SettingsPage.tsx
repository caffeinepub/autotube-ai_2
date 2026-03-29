import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  ChevronRight,
  Clapperboard,
  Globe,
  Info,
  LogOut,
  Trash2,
  Youtube,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import type { AppState } from "../App";

interface Props {
  state: AppState;
  update: (p: Partial<AppState>) => void;
}

const nicheOptions = [
  { id: "motivation", label: "🔥 Motivation" },
  { id: "gaming", label: "🎮 Gaming" },
  { id: "ai-tools", label: "🤖 AI Tools" },
  { id: "story", label: "📖 Story" },
  { id: "facts", label: "💡 Facts" },
  { id: "finance", label: "💰 Finance" },
  { id: "tech", label: "⚡ Tech" },
];

const templateOptions = ["Motivational", "Shorts", "Story", "Documentary"];
const languageOptions = [
  "English",
  "Spanish",
  "Hindi",
  "Portuguese",
  "French",
  "German",
];
const frequencyOptions = ["Daily", "Weekly", "Custom"];

export default function SettingsPage({ state, update }: Props) {
  const [selectedNiches, setSelectedNiches] = useState<string[]>([
    "motivation",
    "ai-tools",
  ]);
  const [defaultFrequency, setDefaultFrequency] = useState("Daily");
  const [defaultTemplate, setDefaultTemplate] = useState("Motivational");
  const [defaultLanguage, setDefaultLanguage] = useState("English");
  const [channelName, setChannelName] = useState(state.channelName || "");
  const [editingChannel, setEditingChannel] = useState(false);

  const toggleNiche = (id: string) => {
    setSelectedNiches((prev) =>
      prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id],
    );
  };

  const connectChannel = () => {
    const name = channelName.trim() || "My YouTube Channel";
    update({ channelConnected: true, channelName: name });
    setEditingChannel(false);
    toast.success("YouTube channel connected! 🎉");
  };

  const disconnectChannel = () => {
    update({ channelConnected: false, channelName: "" });
    setChannelName("");
    toast.success("Channel disconnected");
  };

  const SectionHeader = ({ title }: { title: string }) => (
    <p
      className="text-xs font-semibold uppercase tracking-wider px-1 mb-2"
      style={{ color: "#64748b" }}
    >
      {title}
    </p>
  );

  const SettingCard = ({ children }: { children: React.ReactNode }) => (
    <div
      className="rounded-2xl mb-3"
      style={{
        background: "#12121e",
        border: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      {children}
    </div>
  );

  return (
    <div className="flex flex-col" data-ocid="settings.page">
      {/* Header */}
      <div className="px-5 pt-12 pb-4">
        <h1 className="text-xl font-bold text-white mb-1">Settings</h1>
        <p className="text-xs" style={{ color: "#64748b" }}>
          Customize your AutoTube experience
        </p>
      </div>

      <div className="px-5">
        {/* YouTube Channel */}
        <SectionHeader title="YouTube Channel" />
        <SettingCard>
          {state.channelConnected ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4"
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                  }}
                >
                  {(state.channelName || "M").charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {state.channelName || "My Channel"}
                  </p>
                  <p className="text-xs" style={{ color: "#22c55e" }}>
                    Connected ✓
                  </p>
                </div>
                <div className="ml-auto">
                  <Youtube className="w-5 h-5" style={{ color: "#ef4444" }} />
                </div>
              </div>
              <button
                type="button"
                onClick={disconnectChannel}
                className="w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all"
                style={{
                  background: "rgba(239,68,68,0.1)",
                  color: "#ef4444",
                  border: "1px solid rgba(239,68,68,0.2)",
                }}
                data-ocid="settings.disconnect_channel.button"
              >
                <LogOut className="w-4 h-4" /> Disconnect Channel
              </button>
            </motion.div>
          ) : (
            <div className="p-4">
              {!editingChannel ? (
                <>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: "rgba(239,68,68,0.15)" }}
                    >
                      <Youtube
                        className="w-5 h-5"
                        style={{ color: "#ef4444" }}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">
                        YouTube Channel
                      </p>
                      <p className="text-xs" style={{ color: "#64748b" }}>
                        Not connected
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingChannel(true)}
                    className="w-full py-3 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 glow-btn transition-all"
                    style={{
                      background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                    }}
                    data-ocid="settings.connect_channel.button"
                  >
                    <Youtube className="w-4 h-4" /> Connect with Google
                  </button>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <p className="text-xs mb-2" style={{ color: "#94a3b8" }}>
                    Channel Name
                  </p>
                  <input
                    type="text"
                    placeholder="Enter your channel name"
                    value={channelName}
                    onChange={(e) => setChannelName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white outline-none mb-3"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    data-ocid="settings.channel_name.input"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingChannel(false)}
                      className="flex-1 py-2.5 rounded-xl text-sm font-semibold"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        color: "#64748b",
                      }}
                      data-ocid="settings.connect_cancel.cancel_button"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={connectChannel}
                      className="flex-1 py-2.5 rounded-xl text-sm font-semibold glow-btn"
                      style={{
                        background: "linear-gradient(135deg, #7c3aed, #2563eb)",
                        color: "#fff",
                      }}
                      data-ocid="settings.connect_confirm.confirm_button"
                    >
                      Connect
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          )}
        </SettingCard>

        {/* Niche Preferences */}
        <SectionHeader title="Niche Preferences" />
        <SettingCard>
          <div className="p-4">
            <div className="flex flex-wrap gap-2">
              {nicheOptions.map((niche) => (
                <button
                  type="button"
                  key={niche.id}
                  onClick={() => toggleNiche(niche.id)}
                  className="text-xs font-medium px-3 py-1.5 rounded-full transition-all"
                  style={{
                    background: selectedNiches.includes(niche.id)
                      ? "rgba(124,58,237,0.2)"
                      : "rgba(255,255,255,0.05)",
                    border: selectedNiches.includes(niche.id)
                      ? "1px solid rgba(168,85,247,0.5)"
                      : "1px solid rgba(255,255,255,0.06)",
                    color: selectedNiches.includes(niche.id)
                      ? "#a855f7"
                      : "#64748b",
                  }}
                  data-ocid="settings.niche.toggle"
                >
                  {niche.label}
                </button>
              ))}
            </div>
          </div>
        </SettingCard>

        {/* Schedule */}
        <SectionHeader title="Default Schedule" />
        <SettingCard>
          <div className="p-4">
            <span className="text-xs mb-2 block" style={{ color: "#94a3b8" }}>
              Upload Frequency
            </span>
            <Select
              value={defaultFrequency}
              onValueChange={setDefaultFrequency}
            >
              <SelectTrigger
                className="w-full rounded-xl"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#fff",
                }}
                data-ocid="settings.frequency.select"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent
                style={{
                  background: "#1a1a2e",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                {frequencyOptions.map((f) => (
                  <SelectItem key={f} value={f} style={{ color: "#fff" }}>
                    {f}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </SettingCard>

        {/* Video Settings */}
        <SectionHeader title="Video Settings" />
        <SettingCard>
          <div className="p-4 flex flex-col gap-4">
            <div>
              <span
                className="text-xs mb-2 flex items-center gap-1.5"
                style={{ color: "#94a3b8" }}
              >
                <Clapperboard className="w-3.5 h-3.5" /> Default Template
              </span>
              <Select
                value={defaultTemplate}
                onValueChange={setDefaultTemplate}
              >
                <SelectTrigger
                  className="w-full rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#fff",
                  }}
                  data-ocid="settings.template.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  style={{
                    background: "#1a1a2e",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {templateOptions.map((t) => (
                    <SelectItem key={t} value={t} style={{ color: "#fff" }}>
                      {t}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <span
                className="text-xs mb-2 flex items-center gap-1.5"
                style={{ color: "#94a3b8" }}
              >
                <Globe className="w-3.5 h-3.5" /> Default Language
              </span>
              <Select
                value={defaultLanguage}
                onValueChange={setDefaultLanguage}
              >
                <SelectTrigger
                  className="w-full rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#fff",
                  }}
                  data-ocid="settings.language.select"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  style={{
                    background: "#1a1a2e",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {languageOptions.map((l) => (
                    <SelectItem key={l} value={l} style={{ color: "#fff" }}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </SettingCard>

        {/* App */}
        <SectionHeader title="App" />
        <SettingCard>
          <div
            className="divide-y"
            style={{ borderColor: "rgba(255,255,255,0.04)" }}
          >
            <div className="flex items-center justify-between p-4">
              <span className="text-sm text-white">Dark Mode</span>
              <Switch
                checked={true}
                onCheckedChange={() => {}}
                data-ocid="settings.dark_mode.switch"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                toast.success("Library cleared");
              }}
              className="w-full flex items-center justify-between p-4 transition-all active:opacity-70"
              data-ocid="settings.clear_library.delete_button"
            >
              <div className="flex items-center gap-2">
                <Trash2 className="w-4 h-4" style={{ color: "#ef4444" }} />
                <span className="text-sm" style={{ color: "#ef4444" }}>
                  Clear Library
                </span>
              </div>
              <ChevronRight className="w-4 h-4" style={{ color: "#374151" }} />
            </button>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4" style={{ color: "#64748b" }} />
                <span className="text-sm text-white">Version</span>
              </div>
              <span className="text-sm font-semibold gradient-text">
                AutoTube AI v1.0
              </span>
            </div>
          </div>
        </SettingCard>

        {/* Footer */}
        <div className="text-center py-6">
          <p className="text-xs" style={{ color: "#374151" }}>
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: "#4b5563" }}
            >
              Built with ❤️ using caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
