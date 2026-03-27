import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronRight, Dumbbell } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import {
  type Category,
  type Difficulty,
  type Exercise,
  exercises,
} from "../data/exercises";

const difficultyColor: Record<Difficulty, string> = {
  beginner: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  intermediate: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  advanced: "bg-red-500/20 text-red-400 border-red-500/30",
};

const categoryLabels: Record<Category | "all", string> = {
  all: "All",
  upper: "Upper Body",
  lower: "Lower Body",
  core: "Core",
  full: "Full Body",
  cardio: "Cardio",
};

const difficultyLabels: Record<Difficulty | "all", string> = {
  all: "All",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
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
      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
        active
          ? "bg-brand border-brand text-brand-dark"
          : "border-[#2C3540] text-[#A7B2BE] hover:border-brand/50 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

export default function Exercises() {
  const [catFilter, setCatFilter] = useState<Category | "all">("all");
  const [diffFilter, setDiffFilter] = useState<Difficulty | "all">("all");
  const [selected, setSelected] = useState<Exercise | null>(null);

  const filtered = exercises.filter((ex) => {
    const catMatch = catFilter === "all" || ex.category === catFilter;
    const diffMatch = diffFilter === "all" || ex.difficulty === diffFilter;
    return catMatch && diffMatch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <h1 className="font-display font-black uppercase text-3xl text-white tracking-tight mb-2">
          Exercise Library
        </h1>
        <p className="text-[#A7B2BE]">
          {exercises.length} exercises — zero equipment needed
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {(Object.keys(categoryLabels) as (Category | "all")[]).map((cat) => (
            <FilterBtn
              key={cat}
              active={catFilter === cat}
              onClick={() => setCatFilter(cat)}
              ocid={`exercises.${cat}.tab`}
            >
              {categoryLabels[cat]}
            </FilterBtn>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(difficultyLabels) as (Difficulty | "all")[]).map(
            (d) => (
              <FilterBtn
                key={d}
                active={diffFilter === d}
                onClick={() => setDiffFilter(d)}
                ocid={`exercises.diff.${d}.tab`}
              >
                {difficultyLabels[d]}
              </FilterBtn>
            ),
          )}
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((ex, i) => (
            <motion.button
              key={ex.id}
              data-ocid={`exercises.exercise.item.${i + 1}`}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelected(ex)}
              className="rounded-xl p-4 text-left border border-[#2C3540] hover:border-brand/40 transition-all cursor-pointer group"
              style={{ background: "#1B2632" }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 transition-colors group-hover:bg-brand/20"
                style={{ background: "rgba(200,255,46,0.1)" }}
              >
                <Dumbbell size={18} className="text-brand" />
              </div>
              <h3 className="font-display font-bold text-white text-sm mb-1 leading-tight">
                {ex.name}
              </h3>
              <p className="text-[#A7B2BE] text-xs mb-3 leading-relaxed">
                {ex.muscleGroups.slice(0, 2).join(" · ")}
              </p>
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${difficultyColor[ex.difficulty]}`}
                >
                  {ex.difficulty}
                </span>
                <ChevronRight
                  size={14}
                  className="text-[#A7B2BE] group-hover:text-brand transition-colors"
                />
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 && (
        <div
          data-ocid="exercises.empty_state"
          className="text-center py-20 text-[#A7B2BE]"
        >
          <Dumbbell size={40} className="mx-auto mb-4 opacity-30" />
          <p className="font-semibold">No exercises match your filters</p>
        </div>
      )}

      {/* Detail Modal */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent
          data-ocid="exercises.exercise.dialog"
          className="border-[#2C3540] text-foreground max-w-lg max-h-[85vh] overflow-y-auto"
          style={{ background: "#1B2632" }}
        >
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`text-xs font-bold px-2.5 py-1 rounded-full border capitalize ${difficultyColor[selected.difficulty]}`}
                  >
                    {selected.difficulty}
                  </span>
                  <span className="text-xs border border-[#2C3540] text-[#A7B2BE] px-2 py-0.5 rounded-full">
                    {categoryLabels[selected.category]}
                  </span>
                </div>
                <DialogTitle className="font-display font-black text-white text-2xl">
                  {selected.name}
                </DialogTitle>
              </DialogHeader>

              <div className="flex flex-wrap gap-2 my-3">
                {selected.muscleGroups.map((mg) => (
                  <span
                    key={mg}
                    className="text-xs border px-2 py-0.5 rounded-full text-brand border-brand/30"
                    style={{ background: "rgba(200,255,46,0.08)" }}
                  >
                    {mg}
                  </span>
                ))}
              </div>

              <p className="text-[#A7B2BE] text-sm mb-5">
                {selected.description}
              </p>

              <div className="mb-5">
                <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-3">
                  Instructions
                </h4>
                <ol className="space-y-3">
                  {selected.instructions.map((step, idx) => (
                    <li key={step.slice(0, 20)} className="flex gap-3 text-sm">
                      <span className="flex-shrink-0 w-6 h-6 bg-brand text-brand-dark rounded-full flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-[#A7B2BE] leading-relaxed">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div
                className="rounded-lg p-3 flex items-center gap-3 border border-[#2C3540]"
                style={{ background: "#222C36" }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(200,255,46,0.1)" }}
                >
                  <Dumbbell size={14} className="text-brand" />
                </div>
                <div>
                  <div className="text-xs text-[#A7B2BE] uppercase tracking-wider">
                    Recommendation
                  </div>
                  <div className="text-white font-semibold text-sm">
                    {selected.recommendation}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
