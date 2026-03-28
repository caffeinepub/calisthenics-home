import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { type Skill, skills } from "../data/skills";

type Tier = "all" | "foundation" | "intermediate" | "advanced" | "elite";

const tierConfig = {
  foundation: {
    label: "Foundation",
    color: "text-emerald-400",
    border: "border-emerald-500/40",
    bg: "bg-emerald-500/10",
    dot: "bg-emerald-400",
  },
  intermediate: {
    label: "Intermediate",
    color: "text-amber-400",
    border: "border-amber-500/40",
    bg: "bg-amber-500/10",
    dot: "bg-amber-400",
  },
  advanced: {
    label: "Advanced",
    color: "text-red-400",
    border: "border-red-500/40",
    bg: "bg-red-500/10",
    dot: "bg-red-400",
  },
  elite: {
    label: "Elite",
    color: "text-purple-400",
    border: "border-purple-500/40",
    bg: "bg-purple-500/10",
    dot: "bg-purple-400",
  },
};

const filterTabs: { label: string; value: Tier }[] = [
  { label: "All Skills", value: "all" },
  { label: "Foundation", value: "foundation" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
  { label: "Elite", value: "elite" },
];

function TierBadge({ tier }: { tier: Skill["tier"] }) {
  const cfg = tierConfig[tier];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide ${cfg.color} ${cfg.bg} ${cfg.border} border`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
      {cfg.label}
    </span>
  );
}

function ChevronIcon({ expanded }: { expanded: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={`w-4 h-4 text-[#A7B2BE] flex-shrink-0 transition-transform duration-200 ${
        expanded ? "rotate-180" : ""
      }`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className ?? "w-4 h-4"}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 5l7 7-7 7"
      />
    </svg>
  );
}

function SkillDetailModal({
  skill,
  open,
  onClose,
}: {
  skill: Skill | null;
  open: boolean;
  onClose: () => void;
}) {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(0);

  if (!skill) return null;
  const cfg = tierConfig[skill.tier];

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-2xl max-h-[90vh] overflow-y-auto border-[#2C3540]"
        style={{ background: "#0F151C" }}
        data-ocid="skills.dialog"
      >
        <DialogHeader>
          <div className="flex items-center gap-3 flex-wrap">
            <TierBadge tier={skill.tier} />
          </div>
          <DialogTitle className="text-2xl font-display font-black text-white mt-2">
            {skill.name}
          </DialogTitle>
          <p className="text-[#A7B2BE] text-sm leading-relaxed">
            {skill.description}
          </p>
        </DialogHeader>

        <div className="space-y-4 mt-2">
          {/* Muscle Groups */}
          <div>
            <p className="text-xs font-bold tracking-widest text-[#A7B2BE] uppercase mb-2">
              Muscle Groups
            </p>
            <div className="flex flex-wrap gap-1.5">
              {skill.muscleGroups.map((m) => (
                <span
                  key={m}
                  className="px-2.5 py-0.5 rounded-md bg-[#1B2632] border border-[#2C3540] text-xs text-[#A7B2BE]"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          {/* Prerequisites */}
          {skill.prerequisites.length > 0 && (
            <div>
              <p className="text-xs font-bold tracking-widest text-[#A7B2BE] uppercase mb-2">
                Prerequisites
              </p>
              <div className="flex flex-wrap gap-1.5">
                {skill.prerequisites.map((p) => (
                  <span
                    key={p}
                    className="px-2.5 py-0.5 rounded-md bg-brand/10 border border-brand/30 text-xs text-brand"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Phases */}
          <div>
            <p className="text-xs font-bold tracking-widest text-[#A7B2BE] uppercase mb-3">
              Learning Plan — {skill.phases.length} Phases
            </p>
            <div className="space-y-2">
              {skill.phases.map((phase, idx) => (
                <div key={phase.name} className="relative">
                  {/* Timeline connector */}
                  {idx < skill.phases.length - 1 && (
                    <div className="absolute left-4 top-12 bottom-0 w-px bg-[#2C3540] z-0" />
                  )}
                  <button
                    type="button"
                    data-ocid={`skills.phase.toggle.${idx + 1}`}
                    onClick={() =>
                      setExpandedPhase(expandedPhase === idx ? null : idx)
                    }
                    className={`relative z-10 w-full text-left rounded-xl border transition-all duration-200 ${
                      expandedPhase === idx
                        ? `${cfg.border} ${cfg.bg}`
                        : "border-[#2C3540] bg-[#1B2632] hover:border-[#3C4550]"
                    }`}
                  >
                    <div className="flex items-center gap-3 p-4">
                      {/* Phase number dot */}
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                          expandedPhase === idx
                            ? `${cfg.border} ${cfg.color}`
                            : "border-[#3C4550] text-[#A7B2BE]"
                        }`}
                      >
                        {idx + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-sm font-bold ${
                            expandedPhase === idx
                              ? "text-white"
                              : "text-[#C8D4DC]"
                          }`}
                        >
                          {phase.name}
                        </p>
                        <p className="text-xs text-[#A7B2BE] mt-0.5">
                          ⏱ {phase.duration}
                        </p>
                      </div>
                      <ChevronIcon expanded={expandedPhase === idx} />
                    </div>

                    <AnimatePresence initial={false}>
                      {expandedPhase === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 pt-0 space-y-4">
                            <div>
                              <p className="text-xs font-semibold text-[#A7B2BE] uppercase tracking-wide mb-2">
                                Drills
                              </p>
                              <ul className="space-y-1.5">
                                {phase.drills.map((drill) => (
                                  <li
                                    key={drill}
                                    className="flex gap-2 text-sm text-[#C8D4DC]"
                                  >
                                    <span className="text-brand mt-0.5 flex-shrink-0">
                                      →
                                    </span>
                                    <span>{drill}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div
                              className="rounded-lg p-3 border border-brand/20"
                              style={{ background: "rgba(200,255,46,0.05)" }}
                            >
                              <p className="text-xs font-bold text-brand uppercase tracking-wide mb-1">
                                Phase Goal
                              </p>
                              <p className="text-sm text-[#C8D4DC]">
                                {phase.goal}
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-2">
          <Button
            data-ocid="skills.dialog.close_button"
            onClick={onClose}
            variant="outline"
            className="w-full border-[#2C3540] text-[#A7B2BE] hover:text-white hover:border-[#3C4550]"
            style={{ background: "#1B2632" }}
          >
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Skills() {
  const [activeTier, setActiveTier] = useState<Tier>("all");
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const filtered =
    activeTier === "all" ? skills : skills.filter((s) => s.tier === activeTier);

  const handleView = (skill: Skill) => {
    setSelectedSkill(skill);
    setModalOpen(true);
  };

  const handleClose = () => {
    setModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase mb-2">
          Calisthenics Skills
        </p>
        <h1 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
          SKILL
          <span className="text-brand"> PROGRESSION</span>
        </h1>
        <p className="text-[#A7B2BE] mt-3 max-w-2xl text-base">
          Master elite bodyweight skills with structured phase-by-phase plans.
          From foundational holds to elite feats of strength — unlock your
          body&apos;s true potential.
        </p>
      </motion.div>

      {/* Tier Filters */}
      <div className="flex flex-wrap gap-2 mb-8" data-ocid="skills.filter.tab">
        {filterTabs.map((tab) => (
          <button
            type="button"
            key={tab.value}
            data-ocid={`skills.${tab.value}.tab`}
            onClick={() => setActiveTier(tab.value)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
              activeTier === tab.value
                ? "bg-brand text-brand-dark shadow-glow"
                : "bg-[#1B2632] border border-[#2C3540] text-[#A7B2BE] hover:text-white hover:border-[#3C4550]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((skill, i) => {
            const cfg = tierConfig[skill.tier];
            return (
              <motion.div
                key={skill.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                data-ocid={`skills.item.${i + 1}`}
              >
                <button
                  type="button"
                  onClick={() => handleView(skill)}
                  data-ocid={`skills.card.button.${i + 1}`}
                  className="w-full text-left group rounded-xl border border-[#2C3540] bg-[#1B2632] p-5 hover:border-[#3C4550] transition-all duration-200 hover:bg-[#1F2D3B] hover:-translate-y-0.5"
                >
                  {/* Top row */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <TierBadge tier={skill.tier} />
                    <span className="text-[#A7B2BE] text-xs">
                      {skill.phases.length} phases
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="font-display font-black text-lg text-white group-hover:text-brand transition-colors duration-200 mb-1">
                    {skill.name}
                  </h3>

                  {/* Description */}
                  <p className="text-[#A7B2BE] text-sm leading-relaxed line-clamp-2 mb-4">
                    {skill.description}
                  </p>

                  {/* Muscle groups */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {skill.muscleGroups.slice(0, 3).map((m) => (
                      <span
                        key={m}
                        className="px-2 py-0.5 rounded-md bg-[#0B1117] border border-[#2C3540] text-xs text-[#A7B2BE]"
                      >
                        {m}
                      </span>
                    ))}
                    {skill.muscleGroups.length > 3 && (
                      <span className="px-2 py-0.5 rounded-md bg-[#0B1117] border border-[#2C3540] text-xs text-[#A7B2BE]">
                        +{skill.muscleGroups.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Prerequisites */}
                  {skill.prerequisites.length > 0 && (
                    <div className="flex items-center gap-1.5 mb-4 flex-wrap">
                      <span className="text-xs text-[#A7B2BE]">Requires:</span>
                      {skill.prerequisites.map((p) => (
                        <span
                          key={p}
                          className="text-xs text-brand font-medium"
                        >
                          {p}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* CTA */}
                  <div
                    className={`flex items-center gap-2 text-sm font-bold ${cfg.color} group-hover:gap-3 transition-all duration-200`}
                  >
                    View Plan
                    <ArrowRightIcon />
                  </div>
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div
          data-ocid="skills.empty_state"
          className="text-center py-20 text-[#A7B2BE]"
        >
          <p className="text-lg font-semibold">No skills in this tier yet.</p>
        </div>
      )}

      <SkillDetailModal
        skill={selectedSkill}
        open={modalOpen}
        onClose={handleClose}
      />
    </div>
  );
}
