import {
  CheckCircle,
  ChevronLeft,
  Pause,
  Play,
  SkipForward,
  Trophy,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { getExerciseById } from "../data/exercises";
import type { Routine } from "../data/routines";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useLogWorkout } from "../hooks/useQueries";

interface ActiveWorkoutProps {
  routine: Routine;
  onEnd: () => void;
}

const REST_DURATION = 30;

type Phase = "exercise" | "rest" | "complete";

export default function ActiveWorkout({ routine, onEnd }: ActiveWorkoutProps) {
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [setIndex, setSetIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("exercise");
  const [timeLeft, setTimeLeft] = useState(0);
  const [paused, setPaused] = useState(false);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [logged, setLogged] = useState(false);

  const { identity } = useInternetIdentity();
  const logWorkout = useLogWorkout();
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentRoutineEx = routine.exercises[exerciseIndex];
  const currentExercise = currentRoutineEx
    ? getExerciseById(currentRoutineEx.exerciseId)
    : null;
  const totalExercises = routine.exercises.length;
  const isTimedExercise = !!currentRoutineEx?.seconds;
  const exerciseDuration = currentRoutineEx?.seconds ?? 0;
  const totalSets = currentRoutineEx?.sets ?? 1;

  const initTimer = useCallback(
    (p: Phase, exIdx: number) => {
      if (p === "rest") {
        setTimeLeft(REST_DURATION);
      } else if (p === "exercise") {
        const re = routine.exercises[exIdx];
        if (re?.seconds) {
          setTimeLeft(re.seconds);
        } else {
          setTimeLeft(0);
        }
      }
    },
    [routine.exercises],
  );

  useEffect(() => {
    elapsedRef.current = setInterval(() => {
      if (!paused && phase !== "complete") {
        setTotalElapsed((t) => t + 1);
      }
    }, 1000);
    return () => {
      if (elapsedRef.current) clearInterval(elapsedRef.current);
    };
  }, [paused, phase]);

  useEffect(() => {
    initTimer(phase, exerciseIndex);
  }, [phase, exerciseIndex, initTimer]);

  const handleNext = useCallback(() => {
    if (phase === "rest") {
      const nextSet = setIndex + 1;
      const re = routine.exercises[exerciseIndex];
      if (nextSet < (re?.sets ?? 1)) {
        setSetIndex(nextSet);
        setPhase("exercise");
      } else {
        const nextEx = exerciseIndex + 1;
        if (nextEx < routine.exercises.length) {
          setExerciseIndex(nextEx);
          setSetIndex(0);
          setPhase("exercise");
        } else {
          setPhase("complete");
        }
      }
    } else {
      const nextSet = setIndex + 1;
      const re = routine.exercises[exerciseIndex];
      const totalS = re?.sets ?? 1;
      if (nextSet < totalS) {
        setSetIndex(nextSet);
        setPhase("rest");
      } else {
        const nextEx = exerciseIndex + 1;
        if (nextEx < routine.exercises.length) {
          setExerciseIndex(nextEx);
          setSetIndex(0);
          setPhase("rest");
        } else {
          setPhase("complete");
        }
      }
    }
  }, [phase, setIndex, exerciseIndex, routine.exercises]);

  useEffect(() => {
    if (phase === "complete") return;
    if (!isTimedExercise && phase === "exercise") return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (!paused) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current!);
            handleNext();
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, phase, isTimedExercise, handleNext]);

  const handlePrev = () => {
    if (exerciseIndex > 0) {
      setExerciseIndex((i) => i - 1);
      setSetIndex(0);
      setPhase("exercise");
    }
  };

  const handleLogWorkout = async () => {
    if (logged) return;
    setLogged(true);
    if (identity) {
      try {
        await logWorkout.mutateAsync({
          routineName: routine.name,
          durationSeconds: totalElapsed,
        });
        toast.success("Workout logged!");
      } catch {
        toast.error("Failed to log workout. Please try again.");
        setLogged(false);
        return;
      }
    } else {
      const key = "cali_workout_history";
      const existing = JSON.parse(localStorage.getItem(key) ?? "[]");
      existing.unshift({
        id: Date.now(),
        routineName: routine.name,
        routineId: routine.id,
        durationSeconds: totalElapsed,
        completedAt: new Date().toISOString(),
      });
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 50)));
      toast.success("Workout saved locally!");
    }
    onEnd();
  };

  // SVG donut ring
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  let progress = 0;
  if (phase === "rest") {
    progress = timeLeft / REST_DURATION;
  } else if (isTimedExercise && exerciseDuration > 0) {
    progress = timeLeft / exerciseDuration;
  } else {
    progress = 1;
  }
  const strokeOffset = circumference * (1 - progress);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  if (phase === "complete") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          data-ocid="workout.complete.panel"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "rgba(200,255,46,0.1)" }}
          >
            <Trophy size={40} className="text-brand" />
          </div>
          <h2 className="font-display font-black text-4xl text-white uppercase mb-2">
            WORKOUT COMPLETE!
          </h2>
          <p className="text-[#A7B2BE] mb-2">{routine.name}</p>
          <p className="text-brand font-bold text-2xl mb-8">
            {formatTime(totalElapsed)}
          </p>
          <div className="flex flex-col gap-3">
            <button
              type="button"
              data-ocid="workout.log.button"
              onClick={handleLogWorkout}
              disabled={logged || logWorkout.isPending}
              className="bg-brand hover:bg-brand-hover disabled:opacity-50 text-brand-dark font-bold uppercase tracking-wider py-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <CheckCircle size={18} />
              {logged ? "Logged!" : "Log Workout"}
            </button>
            <button
              type="button"
              data-ocid="workout.skip_log.button"
              onClick={onEnd}
              className="border border-[#2C3540] text-[#A7B2BE] hover:text-white font-semibold py-4 rounded-xl transition-colors"
            >
              Skip & Exit
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          type="button"
          data-ocid="workout.back.button"
          onClick={onEnd}
          className="text-[#A7B2BE] hover:text-white transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <div>
          <h1 className="font-display font-black text-white text-xl uppercase">
            {routine.name}
          </h1>
          <p className="text-[#A7B2BE] text-sm">
            Exercise {exerciseIndex + 1} of {totalExercises}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="w-full rounded-full h-2 mb-10"
        style={{ background: "#1B2632" }}
      >
        <motion.div
          className="h-2 bg-brand rounded-full"
          animate={{ width: `${(exerciseIndex / totalExercises) * 100}%` }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Main panel */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Exercise info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${exerciseIndex}-${phase}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
            className="border border-[#2C3540] rounded-xl p-6"
            style={{ background: "#1B2632" }}
          >
            {phase === "rest" ? (
              <>
                <div className="text-brand font-display font-black text-3xl uppercase mb-2">
                  REST
                </div>
                <p className="text-[#A7B2BE] text-sm mb-4">
                  Catch your breath. Next up:
                </p>
                <div
                  className="rounded-lg p-4"
                  style={{ background: "#222C36" }}
                >
                  <p className="text-white font-bold">
                    {getExerciseById(
                      routine.exercises[
                        setIndex + 1 < (currentRoutineEx?.sets ?? 1)
                          ? exerciseIndex
                          : Math.min(exerciseIndex + 1, totalExercises - 1)
                      ]?.exerciseId ?? "",
                    )?.name ?? "—"}
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="mb-4">
                  <p className="text-[#A7B2BE] text-xs uppercase tracking-wider mb-1">
                    Set {setIndex + 1} of {totalSets}
                  </p>
                  <h2 className="font-display font-black text-white text-3xl uppercase">
                    {currentExercise?.name}
                  </h2>
                </div>
                <div
                  className="rounded-lg px-4 py-3 mb-4 inline-block border border-brand/20"
                  style={{ background: "rgba(200,255,46,0.08)" }}
                >
                  <span className="text-brand font-bold text-sm">
                    {currentRoutineEx?.reps
                      ? `${currentRoutineEx.reps} REPS`
                      : `${currentRoutineEx?.seconds}s`}
                  </span>
                </div>
                <p className="text-[#A7B2BE] text-sm mb-5 leading-relaxed">
                  {currentExercise?.description}
                </p>
                <div className="space-y-2">
                  {currentExercise?.instructions
                    .slice(0, 3)
                    .map((step, idx) => (
                      <div
                        key={step.slice(0, 15)}
                        className="flex gap-2 text-xs text-[#A7B2BE]"
                      >
                        <span
                          className="flex-shrink-0 w-4 h-4 text-brand rounded-full flex items-center justify-center font-bold"
                          style={{ background: "rgba(200,255,46,0.15)" }}
                        >
                          {idx + 1}
                        </span>
                        {step}
                      </div>
                    ))}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Timer donut */}
        <div className="flex flex-col items-center justify-center gap-6">
          <div className="relative">
            <svg
              width="200"
              height="200"
              className="-rotate-90"
              aria-hidden="true"
            >
              <title>Workout progress timer</title>
              <circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#222C36"
                strokeWidth="12"
              />
              <motion.circle
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke="#C8FF2E"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset: strokeOffset }}
                transition={{ duration: 0.5, ease: "linear" }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {phase === "rest" || isTimedExercise ? (
                <>
                  <span className="font-display font-black text-3xl text-white">
                    {timeLeft}s
                  </span>
                  <span className="text-[#A7B2BE] text-xs uppercase tracking-wider">
                    {phase === "rest" ? "rest" : "remaining"}
                  </span>
                </>
              ) : (
                <>
                  <span className="font-display font-black text-2xl text-white">
                    {currentRoutineEx?.reps}
                  </span>
                  <span className="text-[#A7B2BE] text-xs uppercase tracking-wider">
                    reps
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="text-center">
            <div className="text-[#A7B2BE] text-xs uppercase tracking-wider mb-1">
              Elapsed
            </div>
            <div className="font-display font-bold text-white text-xl">
              {formatTime(totalElapsed)}
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              data-ocid="workout.prev.button"
              onClick={handlePrev}
              disabled={exerciseIndex === 0}
              className="w-12 h-12 rounded-full border border-[#2C3540] flex items-center justify-center text-[#A7B2BE] hover:text-white hover:border-brand/50 disabled:opacity-30 transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              data-ocid="workout.pause.toggle"
              onClick={() => setPaused((p) => !p)}
              className="w-16 h-16 rounded-full bg-brand hover:bg-brand-hover flex items-center justify-center text-brand-dark transition-colors shadow-glow animate-pulse-glow"
            >
              {paused ? <Play size={24} fill="#0B1117" /> : <Pause size={24} />}
            </button>
            <button
              type="button"
              data-ocid="workout.skip.button"
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-[#2C3540] flex items-center justify-center text-[#A7B2BE] hover:text-white hover:border-brand/50 transition-colors"
            >
              <SkipForward size={20} />
            </button>
          </div>

          {phase !== "rest" && !isTimedExercise && (
            <button
              type="button"
              data-ocid="workout.done_set.button"
              onClick={handleNext}
              className="border font-bold uppercase text-sm tracking-wider px-8 py-3 rounded-lg transition-colors text-brand border-brand/30 hover:bg-brand/10"
              style={{ background: "rgba(200,255,46,0.06)" }}
            >
              Done — Next Set
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
