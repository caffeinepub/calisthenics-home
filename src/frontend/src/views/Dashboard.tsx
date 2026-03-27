import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Clock,
  Dumbbell,
  Flame,
  Play,
  Timer,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { View } from "../App";
import { routines } from "../data/routines";
import type { Routine } from "../data/routines";

interface DashboardProps {
  onNavigate: (view: View) => void;
  onStartRoutine: (routine: Routine) => void;
}

const difficultyColor: Record<string, string> = {
  beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  intermediate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

const features = [
  {
    icon: BookOpen,
    title: "Exercise Library",
    desc: "20+ bodyweight exercises with step-by-step instructions and muscle group targeting.",
  },
  {
    icon: Dumbbell,
    title: "Guided Routines",
    desc: "Beginner to advanced programs crafted for every fitness level — no equipment needed.",
  },
  {
    icon: Timer,
    title: "Workout Timer",
    desc: "Visual donut-ring timer with guided rest intervals keeps you on track every rep.",
  },
  {
    icon: BarChart3,
    title: "Progress Tracker",
    desc: "Track streaks, weekly activity, and total training time to stay motivated.",
  },
];

const exploreRoutines = [
  routines[0],
  routines[3],
  routines[6],
  routines[8],
].filter(Boolean);

export default function Dashboard({
  onNavigate,
  onStartRoutine,
}: DashboardProps) {
  return (
    <div>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #0B1117 0%, #1B2632 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-2 mb-6">
                <Zap size={14} className="text-brand" fill="#C8FF2E" />
                <span className="text-brand text-xs font-bold uppercase tracking-[0.2em]">
                  Bodyweight Only
                </span>
              </div>
              <h1 className="font-display font-black uppercase leading-none tracking-tight mb-6 text-5xl sm:text-6xl lg:text-7xl">
                <span className="text-white">TRAIN </span>
                <span className="text-brand">ANYWHERE</span>
                <span className="text-white">.</span>
                <br />
                <span className="text-white">NO </span>
                <span className="text-brand">EQUIPMENT</span>
                <span className="text-white">.</span>
                <br />
                <span className="text-white">NO </span>
                <span className="text-brand">EXCUSES</span>
                <span className="text-white">.</span>
              </h1>
              <p className="text-[#A7B2BE] text-lg mb-8 max-w-lg leading-relaxed">
                Pure calisthenics. Zero gear. Maximum results. Your home is your
                gym — dominate it today.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  data-ocid="hero.start_training.button"
                  onClick={() => onNavigate("routines")}
                  className="bg-brand hover:bg-brand-hover text-brand-dark font-bold uppercase text-sm tracking-wider px-8 py-3.5 rounded-lg transition-all hover:shadow-glow flex items-center gap-2"
                >
                  Start Training <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  data-ocid="hero.view_routines.button"
                  onClick={() => onNavigate("routines")}
                  className="border border-[#3D4F5F] text-white font-bold uppercase text-sm tracking-wider px-8 py-3.5 rounded-lg transition-all hover:border-brand/60 hover:text-brand"
                >
                  View Routines
                </button>
              </div>
              {/* Stats strip */}
              <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
                {[
                  { value: "20+", label: "Exercises" },
                  { value: "9", label: "Routines" },
                  { value: "100%", label: "Free" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display font-black text-2xl text-brand">
                      {s.value}
                    </div>
                    <div className="text-[#A7B2BE] text-xs uppercase tracking-wider">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right column — hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[5/6]">
                <img
                  src="/assets/generated/hero-athlete.dim_700x800.jpg"
                  alt="Athlete training"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 50%, #0B1117 100%), linear-gradient(to right, #0B1117 0%, transparent 30%)",
                  }}
                />
                {/* Floating stat card */}
                <div
                  className="absolute bottom-6 right-6 rounded-xl p-4 border border-brand/30"
                  style={{
                    background: "rgba(11,17,23,0.85)",
                    backdropFilter: "blur(12px)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: "rgba(200,255,46,0.15)" }}
                    >
                      <Flame size={18} className="text-brand" />
                    </div>
                    <div>
                      <div className="text-brand font-black font-display text-xl leading-none">
                        30 day
                      </div>
                      <div className="text-[#A7B2BE] text-xs">
                        streak challenge
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Decorative glow */}
              <div
                className="absolute -top-8 -right-8 w-64 h-64 rounded-full opacity-10 blur-3xl"
                style={{ background: "#C8FF2E" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#0A0F14" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display font-black uppercase text-3xl sm:text-4xl text-white mb-3"
            >
              Everything You Need
            </motion.h2>
            <p className="text-[#A7B2BE] max-w-md mx-auto">
              One app. Complete workouts. Zero excuses.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="rounded-xl p-6 border border-[#2C3540] transition-colors hover:border-brand/30 group"
                style={{
                  background:
                    "linear-gradient(135deg, #1B2632 0%, #222C36 100%)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors group-hover:bg-brand/20"
                  style={{ background: "rgba(200,255,46,0.12)" }}
                >
                  <f.icon size={22} className="text-brand" />
                </div>
                <h3 className="font-display font-bold text-white text-lg mb-2">
                  {f.title}
                </h3>
                <p className="text-[#A7B2BE] text-sm leading-relaxed">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPLORE ROUTINES ─────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#0B1117" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display font-black uppercase text-3xl sm:text-4xl text-white mb-2">
                Explore <span className="text-brand">Workouts</span>
              </h2>
              <p className="text-[#A7B2BE]">
                Pick a routine and start moving — right now.
              </p>
            </div>
            <button
              type="button"
              data-ocid="dashboard.all_routines.button"
              onClick={() => onNavigate("routines")}
              className="hidden sm:flex items-center gap-2 text-brand text-sm font-bold hover:gap-3 transition-all"
            >
              View all <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {exploreRoutines.map((routine, i) => (
              <motion.div
                key={routine.id}
                data-ocid={`dashboard.routine.item.${i + 1}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="rounded-xl border border-[#2C3540] overflow-hidden flex flex-col group hover:border-brand/30 transition-colors"
                style={{ background: "#1B2632" }}
              >
                {/* Thumbnail area */}
                <div
                  className="h-32 relative flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #222C36 0%, #1B2632 100%)",
                  }}
                >
                  <Dumbbell
                    size={36}
                    className="text-brand opacity-40 group-hover:opacity-70 transition-opacity"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full border capitalize ${difficultyColor[routine.difficulty]}`}
                    >
                      {routine.difficulty}
                    </span>
                  </div>
                </div>
                {/* Info */}
                <div className="p-4 flex-1">
                  <h3 className="font-display font-bold text-white text-base mb-1 leading-tight">
                    {routine.name}
                  </h3>
                  <div className="flex items-center gap-3 text-xs text-[#A7B2BE] mt-2">
                    <span className="flex items-center gap-1">
                      <Clock size={11} /> {routine.estimatedMinutes} min
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp size={11} /> {routine.exercises.length}{" "}
                      exercises
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  data-ocid={`dashboard.routine.start.${i + 1}`}
                  onClick={() => onStartRoutine(routine)}
                  className="flex items-center justify-center gap-2 py-3 text-brand-dark bg-brand hover:bg-brand-hover font-bold text-xs uppercase tracking-wider transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Play size={12} fill="#0B1117" /> Start
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────── */}
      <section
        className="py-20"
        style={{
          background: "linear-gradient(135deg, #0A0F14 0%, #1B2632 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display font-black uppercase text-4xl sm:text-5xl text-white mb-4">
              Ready to <span className="text-brand">Sweat</span>?
            </h2>
            <p className="text-[#A7B2BE] text-lg mb-8">
              No gym. No excuses. Just you and the floor.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                type="button"
                data-ocid="cta.start_training.button"
                onClick={() => onNavigate("routines")}
                className="bg-brand hover:bg-brand-hover text-brand-dark font-bold uppercase text-sm tracking-wider px-10 py-4 rounded-xl transition-all hover:shadow-glow flex items-center gap-2"
              >
                Start Training <ArrowRight size={16} />
              </button>
              <button
                type="button"
                data-ocid="cta.browse_exercises.button"
                onClick={() => onNavigate("exercises")}
                className="border border-[#3D4F5F] text-white font-bold uppercase text-sm tracking-wider px-10 py-4 rounded-xl transition-all hover:border-brand/60 hover:text-brand"
              >
                Browse Exercises
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
