import { Toaster } from "@/components/ui/sonner";
import { useState } from "react";
import Header from "./components/Header";
import type { Routine } from "./data/routines";
import ActiveWorkout from "./views/ActiveWorkout";
import Dashboard from "./views/Dashboard";
import Exercises from "./views/Exercises";
import Nutrition from "./views/Nutrition";
import Progress from "./views/Progress";
import Routines from "./views/Routines";
import Skills from "./views/Skills";

export type View =
  | "dashboard"
  | "exercises"
  | "routines"
  | "workout"
  | "progress"
  | "skills"
  | "nutrition";

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [activeRoutine, setActiveRoutine] = useState<Routine | null>(null);

  const startRoutine = (routine: Routine) => {
    setActiveRoutine(routine);
    setView("workout");
  };

  const endWorkout = () => {
    setActiveRoutine(null);
    setView("routines");
  };

  return (
    <div className="min-h-screen bg-[#0B1117] text-foreground">
      <Header currentView={view} onNavigate={setView} />
      <main>
        {view === "dashboard" && (
          <Dashboard onNavigate={setView} onStartRoutine={startRoutine} />
        )}
        {view === "exercises" && <Exercises />}
        {view === "routines" && <Routines onStartRoutine={startRoutine} />}
        {view === "workout" && activeRoutine && (
          <ActiveWorkout routine={activeRoutine} onEnd={endWorkout} />
        )}
        {view === "progress" && <Progress />}
        {view === "skills" && <Skills />}
        {view === "nutrition" && <Nutrition />}
      </main>
      <footer
        className="border-t border-[#2C3540] py-8 mt-16"
        style={{ background: "#0A0F14" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-white text-lg tracking-tight">
              CALI<span className="text-brand">-X</span>
            </span>
          </div>
          <p className="text-sm text-[#A7B2BE]">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
      <Toaster />
    </div>
  );
}
