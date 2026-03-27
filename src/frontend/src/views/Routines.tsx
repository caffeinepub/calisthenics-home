import { Clock, Play, TrendingUp } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { Difficulty } from "../data/exercises";
import { type MuscleGroup, type Routine, routines } from "../data/routines";

interface RoutinesProps {
  onStartRoutine: (routine: Routine) => void;
}

const difficultyColor: Record<Difficulty, string> = {
  beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  intermediate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

const muscleGroupLabels: Record<MuscleGroup | "all", string> = {
  all: "All",
  full: "Full Body",
  upper: "Upper Body",
  lower: "Lower Body",
  core: "Core",
  cardio: "Cardio",
};

function FilterBtn({
  active,
  onClick,
  children,
  ocid,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  ocid: string;
}) {
  return (
    <button
      type="button"
      data-ocid={ocid}
      onClick={onClick}
      className={`text-xs font-semibold px-4 py-2 rounded-lg border capitalize transition-colors ${
        active
          ? "bg-brand border-brand text-brand-dark"
          : "border-[#2C3540] text-[#A7B2BE] hover:border-brand/50 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export default function Routines({ onStartRoutine }: RoutinesProps) {
  const [diffFilter, setDiffFilter] = useState<Difficulty | "all">("all");
  const [groupFilter, setGroupFilter] = useState<MuscleGroup | "all">("all");

  const filtered = routines.filter((r) => {
    const diffMatch = diffFilter === "all" || r.difficulty === diffFilter;
    const groupMatch = groupFilter === "all" || r.muscleGroup === groupFilter;
    return diffMatch && groupMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display font-black uppercase text-3xl text-white tracking-tight mb-2">
          Workout Routines
        </h1>
        <p className="text-[#A7B2BE]">
          {routines.length} pre-built programs — pick your challenge
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {(
            ["all", "beginner", "intermediate", "advanced"] as (
              | Difficulty
              | "all"
            )[]
          ).map((d) => (
            <FilterBtn
              key={d}
              active={diffFilter === d}
              onClick={() => setDiffFilter(d)}
              ocid={`routines.diff.${d}.tab`}
            >
              {d === "all" ? "All Levels" : d}
            </FilterBtn>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(muscleGroupLabels) as (MuscleGroup | "all")[]).map(
            (g) => (
              <FilterBtn
                key={g}
                active={groupFilter === g}
                onClick={() => setGroupFilter(g)}
                ocid={`routines.group.${g}.tab`}
              >
                {muscleGroupLabels[g]}
              </FilterBtn>
            ),
          )}
        </div>
      </div>

      {/* Routines grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((routine, i) => (
          <motion.div
            key={routine.id}
            data-ocid={`routines.routine.item.${i + 1}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="border border-[#2C3540] rounded-xl overflow-hidden flex flex-col hover:border-brand/30 transition-colors"
            style={{ background: "#1B2632" }}
          >
            <div className="p-6 flex-1">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-full border capitalize ${difficultyColor[routine.difficulty]}`}
                >
                  {routine.difficulty}
                </span>
                <span
                  className="text-[#A7B2BE] text-xs px-2 py-1 rounded-full"
                  style={{ background: "#222C36" }}
                >
                  {muscleGroupLabels[routine.muscleGroup]}
                </span>
              </div>
              <h3 className="font-display font-bold text-white text-lg mb-2">
                {routine.name}
              </h3>
              <p className="text-[#A7B2BE] text-sm mb-4 leading-relaxed">
                {routine.description}
              </p>
              <div className="flex items-center gap-4 text-xs text-[#A7B2BE]">
                <span className="flex items-center gap-1">
                  <Clock size={12} />
                  {routine.estimatedMinutes} min
                </span>
                <span className="flex items-center gap-1">
                  <TrendingUp size={12} />
                  {routine.exercises.length} exercises
                </span>
              </div>

              {/* Exercise list preview */}
              <div className="mt-4 space-y-1">
                {routine.exercises.slice(0, 3).map((re) => (
                  <div
                    key={re.exerciseId}
                    className="text-xs text-[#A7B2BE] flex items-center gap-2"
                  >
                    <span className="w-1 h-1 bg-brand rounded-full flex-shrink-0" />
                    <span className="capitalize">
                      {re.exerciseId.replace(/-/g, " ")} —{" "}
                      {re.reps
                        ? `${re.sets}×${re.reps} reps`
                        : `${re.sets}×${re.seconds}s`}
                    </span>
                  </div>
                ))}
                {routine.exercises.length > 3 && (
                  <div className="text-xs text-brand">
                    +{routine.exercises.length - 3} more exercises
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              data-ocid={`routines.routine.start.${i + 1}`}
              onClick={() => onStartRoutine(routine)}
              className="bg-brand hover:bg-brand-hover text-brand-dark font-bold uppercase text-xs tracking-wider py-4 transition-colors flex items-center justify-center gap-2"
            >
              <Play size={14} fill="#0B1117" />
              START ROUTINE
            </button>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div
          data-ocid="routines.empty_state"
          className="text-center py-20 text-[#A7B2BE]"
        >
          <TrendingUp size={40} className="mx-auto mb-4 opacity-30" />
          <p className="font-semibold">No routines match your filters</p>
        </div>
      )}
    </div>
  );
}
