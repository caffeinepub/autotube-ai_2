import { Toaster } from "@/components/ui/sonner";
import {
  FolderOpen,
  LayoutDashboard,
  PlusCircle,
  Settings,
} from "lucide-react";
import { useEffect, useState } from "react";
import Create from "./pages/Create";
import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import SettingsPage from "./pages/SettingsPage";

export type Tab = "dashboard" | "create" | "library" | "settings";

export interface AppState {
  channelConnected: boolean;
  channelName: string;
  activeTab: Tab;
  createStep: number;
  selectedNiche: string;
  selectedTopic: string;
  selectedTemplate: string;
  autoRunPipeline: boolean;
}

const defaultState: AppState = {
  channelConnected: false,
  channelName: "",
  activeTab: "dashboard",
  createStep: 1,
  selectedNiche: "",
  selectedTopic: "",
  selectedTemplate: "motivational",
  autoRunPipeline: false,
};

function loadState(): AppState {
  try {
    const saved = localStorage.getItem("autotube_state");
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...defaultState,
        ...parsed,
        activeTab: "dashboard",
        autoRunPipeline: false,
      };
    }
  } catch {}
  return defaultState;
}

function saveState(state: AppState) {
  try {
    const { autoRunPipeline: _, ...toSave } = state;
    localStorage.setItem("autotube_state", JSON.stringify(toSave));
  } catch {}
}

const tabs: {
  id: Tab;
  label: string;
  Icon: React.FC<{ className?: string; style?: React.CSSProperties }>;
}[] = [
  { id: "dashboard", label: "Home", Icon: LayoutDashboard },
  { id: "create", label: "Create", Icon: PlusCircle },
  { id: "library", label: "Library", Icon: FolderOpen },
  { id: "settings", label: "Settings", Icon: Settings },
];

export default function App() {
  const [state, setState] = useState<AppState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const update = (partial: Partial<AppState>) =>
    setState((prev) => ({ ...prev, ...partial }));

  const goToCreate = (autoRun = false) => {
    update({
      activeTab: "create",
      createStep: autoRun ? 4 : 1,
      autoRunPipeline: autoRun,
    });
  };

  const renderPage = () => {
    switch (state.activeTab) {
      case "dashboard":
        return (
          <Dashboard state={state} update={update} goToCreate={goToCreate} />
        );
      case "create":
        return <Create state={state} update={update} />;
      case "library":
        return <Library goToCreate={() => goToCreate(false)} />;
      case "settings":
        return <SettingsPage state={state} update={update} />;
    }
  };

  return (
    <div
      className="flex items-start justify-center min-h-screen"
      style={{ background: "#05050a" }}
    >
      <div
        className="relative flex flex-col w-full max-w-[430px] min-h-screen"
        style={{ background: "#08080f" }}
      >
        {/* Page content */}
        <main className="flex-1 overflow-y-auto pb-20">{renderPage()}</main>

        {/* Bottom navigation */}
        <nav
          className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-50 flex items-center justify-around px-2 pt-2 pb-safe"
          style={{
            background: "rgba(14,14,26,0.95)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            borderTop: "1px solid rgba(255,255,255,0.06)",
            paddingBottom: "max(0.5rem, env(safe-area-inset-bottom, 0.5rem))",
          }}
          data-ocid="main.nav"
        >
          {tabs.map(({ id, label, Icon }) => {
            const active = state.activeTab === id;
            return (
              <button
                type="button"
                key={id}
                onClick={() => update({ activeTab: id })}
                className="flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all duration-200"
                style={{
                  minWidth: 60,
                  background: active ? "rgba(124,58,237,0.12)" : "transparent",
                }}
                data-ocid={`nav.${id}.link`}
              >
                <Icon
                  className="w-5 h-5 transition-all duration-200"
                  style={{
                    color: active ? "#a855f7" : "#4b5563",
                    filter: active
                      ? "drop-shadow(0 0 6px rgba(168,85,247,0.6))"
                      : "none",
                  }}
                />
                <span
                  className="text-[10px] font-medium transition-colors duration-200"
                  style={{ color: active ? "#a855f7" : "#4b5563" }}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </nav>
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: "#1a1a2e",
              border: "1px solid rgba(168,85,247,0.3)",
              color: "#fff",
            },
          }}
        />
      </div>
    </div>
  );
}
