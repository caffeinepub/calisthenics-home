import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Flame, LogIn, Trophy, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useStats, useWorkoutHistory } from "../hooks/useQueries";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Progress() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: history, isLoading: histLoading } = useWorkoutHistory();
  const { data: stats, isLoading: statsLoading } = useStats();

  // Build last-7-days chart from stats.weeklyActivity or history
  const today = new Date();
  const weekData = DAYS.map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (6 - i));
    let count = 0;
    if (stats?.weeklyActivity && stats.weeklyActivity.length === 7) {
      count = Number(stats.weeklyActivity[i]);
    } else if (history) {
      count = history.filter((w) => {
        const date = new Date(Number(w.completedAt) / 1_000_000);
        return (
          date.getFullYear() === d.getFullYear() &&
          date.getMonth() === d.getMonth() &&
          date.getDate() === d.getDate()
        );
      }).length;
    }
    return { label: DAYS[d.getDay()], count };
  });
  const maxCount = Math.max(...weekData.map((d) => d.count), 1);

  // Calculate total minutes from history
  const totalMinutes = history
    ? Math.round(
        history.reduce((acc, w) => acc + Number(w.durationSeconds), 0) / 60,
      )
    : 0;

  const thisWeek = history
    ? history.filter((w) => {
        const date = new Date(Number(w.completedAt) / 1_000_000);
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return date > weekAgo;
      }).length
    : 0;

  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div data-ocid="progress.auth.panel">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(200,255,46,0.1)" }}
          >
            <LogIn size={32} className="text-brand" />
          </div>
          <h2 className="font-display font-black text-3xl text-white uppercase mb-3">
            Sign In to Track Progress
          </h2>
          <p className="text-[#A7B2BE] max-w-md mx-auto mb-8">
            Log in to save your workout history, track stats, and see your
            improvement over time.
          </p>
          <button
            type="button"
            data-ocid="progress.login.button"
            onClick={() => login()}
            className="bg-brand hover:bg-brand-hover text-brand-dark font-bold uppercase tracking-wider px-8 py-3.5 rounded-lg transition-colors"
          >
            Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display font-black uppercase text-3xl text-white tracking-tight mb-2">
          Progress Tracker
        </h1>
        <p className="text-[#A7B2BE]">
          Your training journey, all in one place
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          {
            icon: Trophy,
            label: "Total Workouts",
            value: statsLoading
              ? "—"
              : String(Number(stats?.totalWorkouts ?? 0)),
            color: "text-brand",
          },
          {
            icon: Zap,
            label: "Current Streak",
            value: statsLoading
              ? "—"
              : String(Number(stats?.currentStreak ?? 0)),
            color: "text-brand",
          },
          {
            icon: Flame,
            label: "This Week",
            value: histLoading ? "—" : String(thisWeek),
            color: "text-amber-400",
          },
          {
            icon: Clock,
            label: "Total Minutes",
            value: histLoading ? "—" : String(totalMinutes),
            color: "text-blue-400",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="border border-[#2C3540] rounded-xl p-5 text-center"
            style={{ background: "#1B2632" }}
          >
            <stat.icon className={`mx-auto mb-2 ${stat.color}`} size={22} />
            <div
              className={`font-display font-black text-4xl ${stat.color} mb-1`}
            >
              {stat.value}
            </div>
            <div className="text-[#A7B2BE] text-xs uppercase tracking-wider">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Chart */}
        <div
          className="border border-[#2C3540] rounded-xl p-6"
          style={{ background: "#1B2632" }}
        >
          <h3 className="font-display font-bold text-white uppercase text-sm tracking-wider mb-6">
            Last 7 Days
          </h3>
          <div className="flex items-end gap-3 h-36">
            {weekData.map((day, i) => (
              <div
                key={day.label}
                className="flex-1 flex flex-col items-center gap-2"
              >
                <motion.div
                  initial={{ height: 0 }}
                  animate={{
                    height: `${Math.max((day.count / maxCount) * 100, 8)}%`,
                  }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className={`w-full rounded-t-md ${
                    day.count > 0 ? "bg-brand" : "bg-[#2C3540]"
                  }`}
                  style={{
                    height: `${Math.max((day.count / maxCount) * 100, 8)}%`,
                  }}
                />
                <span className="text-[#A7B2BE] text-xs">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* History list */}
        <div
          className="border border-[#2C3540] rounded-xl p-6"
          style={{ background: "#1B2632" }}
        >
          <h3 className="font-display font-bold text-white uppercase text-sm tracking-wider mb-4">
            Workout History
          </h3>
          {histLoading ? (
            <div
              data-ocid="progress.history.loading_state"
              className="space-y-3"
            >
              {[1, 2, 3].map((i) => (
                <Skeleton
                  key={i}
                  className="h-12"
                  style={{ background: "#222C36" }}
                />
              ))}
            </div>
          ) : history && history.length > 0 ? (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {history.map((w, i) => (
                <div
                  key={String(w.workoutId)}
                  data-ocid={`progress.history.item.${i + 1}`}
                  className="flex items-center justify-between rounded-lg px-4 py-3"
                  style={{ background: "#222C36" }}
                >
                  <div>
                    <p className="text-white text-sm font-semibold">
                      {w.notes || "Workout"}
                    </p>
                    <p className="text-[#A7B2BE] text-xs">
                      {new Date(
                        Number(w.completedAt) / 1_000_000,
                      ).toLocaleDateString()}{" "}
                      · {Math.round(Number(w.durationSeconds) / 60)} min
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div
              data-ocid="progress.history.empty_state"
              className="text-center py-10 text-[#A7B2BE]"
            >
              <Trophy size={32} className="mx-auto mb-3 opacity-30" />
              <p className="text-sm">No workouts logged yet</p>
              <p className="text-xs opacity-70">
                Complete a routine to see it here
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
