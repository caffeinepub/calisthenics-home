import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Camera,
  CameraOff,
  Check,
  FlipHorizontal,
  Pencil,
  Plus,
  Scale,
  Search,
  Trash2,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useCamera } from "../camera/useCamera";
import { foods } from "../data/foods";
import type { Food } from "../data/foods";

interface LogEntry {
  id: string;
  foodId: string;
  foodName: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servingLabel: string;
  multiplier: number;
  loggedAt: number;
}

interface WeightEntry {
  date: string;
  weight: number;
}

const todayKey = () => {
  const d = new Date();
  return `cali_food_log_${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const todayStr = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const MULTIPLIERS = [0.5, 1, 1.5, 2];

const CATEGORY_COLORS: Record<Food["category"], string> = {
  protein: "text-[#4ade80]",
  carbs: "text-[#facc15]",
  fats: "text-[#fb923c]",
  vegetables: "text-[#86efac]",
  fruits: "text-[#f472b6]",
  dairy: "text-[#93c5fd]",
  snacks: "text-[#c4b5fd]",
  drinks: "text-[#67e8f9]",
};

function CalorieRing({ consumed, goal }: { consumed: number; goal: number }) {
  const pct = Math.min(consumed / goal, 1);
  const r = 52;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-32 h-32 flex-shrink-0">
        <svg
          viewBox="0 0 128 128"
          className="w-full h-full -rotate-90"
          aria-label="Calorie progress ring"
          role="img"
        >
          <circle
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="#1e2a35"
            strokeWidth="10"
          />
          <circle
            cx="64"
            cy="64"
            r={r}
            fill="none"
            stroke="#c8ff2e"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ transition: "stroke-dasharray 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black text-white">{consumed}</span>
          <span className="text-[10px] text-[#A7B2BE] uppercase tracking-widest">
            kcal
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <div>
          <p className="text-xs text-[#A7B2BE] uppercase tracking-wide">Goal</p>
          <p className="text-lg font-bold text-white">{goal} kcal</p>
        </div>
        <div>
          <p className="text-xs text-[#A7B2BE] uppercase tracking-wide">
            Remaining
          </p>
          <p
            className={`text-lg font-bold ${goal - consumed < 0 ? "text-red-400" : "text-brand"}`}
          >
            {goal - consumed} kcal
          </p>
        </div>
      </div>
    </div>
  );
}

function MacroBar({
  label,
  value,
  goal,
  color,
}: { label: string; value: number; goal: number; color: string }) {
  const pct = Math.min((value / goal) * 100, 100);
  return (
    <div className="flex-1 min-w-0">
      <div className="flex justify-between items-center mb-1">
        <span className={`text-xs font-bold ${color}`}>{label}</span>
        <span className="text-xs text-[#A7B2BE]">
          {value}g / {goal}g
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[#1e2a35] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${pct}%`,
            backgroundColor: color.replace("text-[", "").replace("]", ""),
          }}
        />
      </div>
    </div>
  );
}

function WeightTrendChart({
  entries,
}: { entries: WeightEntry[]; unit: string }) {
  if (entries.length < 2) return null;
  const W = 300;
  const H = 100;
  const pad = { top: 10, right: 10, bottom: 24, left: 36 };
  const innerW = W - pad.left - pad.right;
  const innerH = H - pad.top - pad.bottom;

  const weights = entries.map((e) => e.weight);
  const minW = Math.min(...weights);
  const maxW = Math.max(...weights);
  const range = maxW - minW || 1;

  const pts = entries.map((e, i) => {
    const x = pad.left + (i / (entries.length - 1)) * innerW;
    const y = pad.top + innerH - ((e.weight - minW) / range) * innerH;
    return { x, y, entry: e };
  });

  const linePath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");
  const areaPath = `${linePath} L ${pts[pts.length - 1].x} ${H - pad.bottom} L ${pts[0].x} ${H - pad.bottom} Z`;

  const ticks = [minW, maxW];

  return (
    <div className="mt-2">
      <p className="text-xs text-[#A7B2BE] uppercase tracking-wide font-semibold mb-2">
        Weekly Trend
      </p>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        aria-label="Weight trend chart"
        role="img"
      >
        <defs>
          <linearGradient id="wgrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c8ff2e" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#c8ff2e" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Y axis ticks */}
        {ticks.map((t) => {
          const y = pad.top + innerH - ((t - minW) / range) * innerH;
          return (
            <g key={t}>
              <line
                x1={pad.left - 4}
                y1={y}
                x2={pad.left + innerW}
                y2={y}
                stroke="#1e2a35"
                strokeWidth="1"
              />
              <text
                x={pad.left - 6}
                y={y + 4}
                textAnchor="end"
                fontSize="9"
                fill="#6B7888"
              >
                {t}
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaPath} fill="url(#wgrad)" />

        {/* Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#c8ff2e"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {/* Dots + X labels */}
        {pts.map((p, i) => (
          <g key={p.entry.date}>
            <circle cx={p.x} cy={p.y} r="3.5" fill="#c8ff2e" />
            {(i === 0 || i === pts.length - 1 || entries.length <= 4) && (
              <text
                x={p.x}
                y={H - pad.bottom + 14}
                textAnchor="middle"
                fontSize="8"
                fill="#6B7888"
              >
                {new Date(`${p.entry.date}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric" },
                )}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function Nutrition() {
  const [log, setLog] = useState<LogEntry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(todayKey()) || "[]");
    } catch {
      return [];
    }
  });

  const [goal, setGoal] = useState<number>(() => {
    const stored = localStorage.getItem("cali_calorie_goal");
    return stored ? Number(stored) : 2000;
  });
  const [editingGoal, setEditingGoal] = useState(false);
  const [goalInput, setGoalInput] = useState(String(goal));

  const [query, setQuery] = useState("");
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [multiplier, setMultiplier] = useState(1);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Weight goal state
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">(
    () => (localStorage.getItem("cali_weight_unit") as "kg" | "lbs") || "lbs",
  );
  const [currentWeight, setCurrentWeight] = useState<string>(
    () => localStorage.getItem("cali_current_weight") || "",
  );
  const [targetWeight, setTargetWeight] = useState<string>(
    () => localStorage.getItem("cali_target_weight") || "",
  );
  const [weightLog, setWeightLog] = useState<WeightEntry[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("cali_weight_log") || "[]");
    } catch {
      return [];
    }
  });
  const [todayWeightInput, setTodayWeightInput] = useState("");
  const [weightSaved, setWeightSaved] = useState(false);

  const capturedObjectUrl = useRef<string | null>(null);

  const {
    videoRef,
    canvasRef,
    isActive,
    isLoading,
    error,
    startCamera,
    stopCamera,
    capturePhoto,
    switchCamera,
  } = useCamera({ facingMode: "environment" });

  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  useEffect(() => {
    localStorage.setItem(todayKey(), JSON.stringify(log));
  }, [log]);
  useEffect(() => {
    localStorage.setItem("cali_calorie_goal", String(goal));
  }, [goal]);
  useEffect(() => {
    localStorage.setItem("cali_weight_unit", weightUnit);
  }, [weightUnit]);
  useEffect(() => {
    localStorage.setItem("cali_weight_log", JSON.stringify(weightLog));
  }, [weightLog]);

  useEffect(() => {
    return () => {
      if (capturedObjectUrl.current)
        URL.revokeObjectURL(capturedObjectUrl.current);
    };
  }, []);

  const consumed = useMemo(
    () => log.reduce((acc, e) => acc + e.calories, 0),
    [log],
  );
  const totalProtein = useMemo(
    () => log.reduce((acc, e) => acc + e.protein, 0),
    [log],
  );
  const totalCarbs = useMemo(
    () => log.reduce((acc, e) => acc + e.carbs, 0),
    [log],
  );
  const totalFat = useMemo(() => log.reduce((acc, e) => acc + e.fat, 0), [log]);

  const macroGoals = useMemo(
    () => ({
      protein: Math.round((goal * 0.3) / 4),
      carbs: Math.round((goal * 0.45) / 4),
      fat: Math.round((goal * 0.25) / 9),
    }),
    [goal],
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return foods.slice(0, 20);
    return foods
      .filter((f) => f.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 20);
  }, [query]);

  const handleCapture = useCallback(async () => {
    const file = await capturePhoto();
    if (!file) return;
    if (capturedObjectUrl.current)
      URL.revokeObjectURL(capturedObjectUrl.current);
    const url = URL.createObjectURL(file);
    capturedObjectUrl.current = url;
    setCapturedImage(url);
    await stopCamera();
  }, [capturePhoto, stopCamera]);

  const handleAddFood = useCallback(() => {
    if (!selectedFood) return;
    const entry: LogEntry = {
      id: String(Date.now()),
      foodId: selectedFood.id,
      foodName: selectedFood.name,
      calories: Math.round(selectedFood.calories * multiplier),
      protein: Math.round(selectedFood.protein * multiplier),
      carbs: Math.round(selectedFood.carbs * multiplier),
      fat: Math.round(selectedFood.fat * multiplier),
      servingLabel: `${multiplier}× ${selectedFood.serving}`,
      multiplier,
      loggedAt: Date.now(),
    };
    setLog((prev) => [entry, ...prev]);
    setSelectedFood(null);
    setQuery("");
    setMultiplier(1);
    setCapturedImage(null);
    if (capturedObjectUrl.current) {
      URL.revokeObjectURL(capturedObjectUrl.current);
      capturedObjectUrl.current = null;
    }
  }, [selectedFood, multiplier]);

  const handleDeleteEntry = (id: string) => {
    setLog((prev) => prev.filter((e) => e.id !== id));
  };

  const saveGoal = () => {
    const val = Number(goalInput);
    if (!Number.isNaN(val) && val > 0) setGoal(val);
    else setGoalInput(String(goal));
    setEditingGoal(false);
  };

  const resetCapture = async () => {
    setCapturedImage(null);
    setSelectedFood(null);
    setQuery("");
    setMultiplier(1);
    if (capturedObjectUrl.current) {
      URL.revokeObjectURL(capturedObjectUrl.current);
      capturedObjectUrl.current = null;
    }
  };

  const saveWeightGoal = () => {
    localStorage.setItem("cali_current_weight", currentWeight);
    localStorage.setItem("cali_target_weight", targetWeight);
    setWeightSaved(true);
    setTimeout(() => setWeightSaved(false), 2000);
  };

  const logTodayWeight = () => {
    const val = Number(todayWeightInput);
    if (Number.isNaN(val) || val <= 0) return;
    const today = todayStr();
    setWeightLog((prev) => {
      const filtered2 = prev.filter((e) => e.date !== today);
      return [{ date: today, weight: val }, ...filtered2].slice(0, 30);
    });
    setTodayWeightInput("");
    // Update current weight to today's logged weight
    setCurrentWeight(String(val));
    localStorage.setItem("cali_current_weight", String(val));
  };

  const weightGoalStatus = useMemo(() => {
    const cur = Number(currentWeight);
    const tgt = Number(targetWeight);
    if (!cur || !tgt) return null;
    const diff = tgt - cur;
    if (Math.abs(diff) < 0.5)
      return {
        type: "maintenance",
        label: "Maintenance",
        desc: "You're at your goal weight!",
        suggestedCalories: goal,
      };
    if (diff < 0) {
      const deficit = Math.min(500, Math.round(Math.abs(diff) * 50));
      return {
        type: "cut",
        label: "Cut (Deficit)",
        desc: `Lose ${Math.abs(diff).toFixed(1)} ${weightUnit}`,
        suggestedCalories: goal - deficit,
      };
    }
    const surplus = Math.min(500, Math.round(diff * 50));
    return {
      type: "bulk",
      label: "Bulk (Surplus)",
      desc: `Gain ${diff.toFixed(1)} ${weightUnit}`,
      suggestedCalories: goal + surplus,
    };
  }, [currentWeight, targetWeight, goal, weightUnit]);

  const eatingStatus = useMemo(() => {
    if (consumed < goal * 0.85) {
      return {
        type: "under",
        label: "Undereating",
        detail: `${goal - consumed} kcal short of your goal`,
      };
    }
    if (consumed > goal * 1.15) {
      return {
        type: "over",
        label: "Overeating",
        detail: `${consumed - goal} kcal over your goal`,
      };
    }
    return {
      type: "track",
      label: "On Track",
      detail: "Great job staying within your calorie goal",
    };
  }, [consumed, goal]);

  const weightProgress = useMemo(() => {
    const cur = Number(currentWeight);
    const tgt = Number(targetWeight);
    if (!cur || !tgt || !weightLog.length) return null;
    const start = weightLog[weightLog.length - 1]?.weight ?? cur;
    const total = Math.abs(tgt - start);
    if (total === 0) return 100;
    const progress = Math.abs(cur - start) / total;
    return Math.min(Math.round(progress * 100), 100);
  }, [currentWeight, targetWeight, weightLog]);

  const last7 = useMemo(() => weightLog.slice(0, 7), [weightLog]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="font-display font-black text-3xl tracking-tight text-white">
          Calorie <span className="text-brand">Counter</span>
        </h1>
        <p className="text-sm text-[#A7B2BE] mt-1">
          Track your daily nutrition
        </p>
      </div>

      {/* Daily Summary */}
      <Card className="border-white/5 bg-[#111820]">
        <CardContent className="pt-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <CalorieRing consumed={consumed} goal={goal} />
            <div className="flex flex-col items-end justify-center">
              <p className="text-xs text-[#A7B2BE] uppercase tracking-wide mb-1">
                Daily Goal
              </p>
              {editingGoal ? (
                <div className="flex items-center gap-2">
                  <Input
                    data-ocid="nutrition.goal.input"
                    type="number"
                    value={goalInput}
                    onChange={(e) => setGoalInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && saveGoal()}
                    className="w-24 text-right bg-[#1a2330] border-white/10 text-white h-8 text-sm"
                    autoFocus
                  />
                  <Button
                    data-ocid="nutrition.goal.save_button"
                    size="icon"
                    className="h-8 w-8 bg-brand hover:bg-brand-hover text-brand-dark"
                    onClick={saveGoal}
                  >
                    <Check size={14} />
                  </Button>
                  <Button
                    data-ocid="nutrition.goal.cancel_button"
                    size="icon"
                    variant="ghost"
                    className="h-8 w-8 text-[#A7B2BE]"
                    onClick={() => {
                      setGoalInput(String(goal));
                      setEditingGoal(false);
                    }}
                  >
                    <X size={14} />
                  </Button>
                </div>
              ) : (
                <button
                  type="button"
                  data-ocid="nutrition.goal.edit_button"
                  onClick={() => {
                    setGoalInput(String(goal));
                    setEditingGoal(true);
                  }}
                  className="flex items-center gap-1.5 text-white font-bold text-xl hover:text-brand transition-colors group"
                >
                  {goal} kcal
                  <Pencil
                    size={13}
                    className="text-[#A7B2BE] group-hover:text-brand transition-colors"
                  />
                </button>
              )}
            </div>
          </div>

          {/* Macro breakdown */}
          <div className="mt-5 space-y-2">
            <p className="text-xs text-[#A7B2BE] uppercase tracking-wide font-semibold">
              Macros
            </p>
            <div className="flex gap-4">
              <MacroBar
                label="Protein"
                value={totalProtein}
                goal={macroGoals.protein}
                color="#67e8f9"
              />
              <MacroBar
                label="Carbs"
                value={totalCarbs}
                goal={macroGoals.carbs}
                color="#facc15"
              />
              <MacroBar
                label="Fat"
                value={totalFat}
                goal={macroGoals.fat}
                color="#fb923c"
              />
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-4 h-2 rounded-full bg-[#1e2a35] overflow-hidden">
            <div
              className="h-full rounded-full bg-brand transition-all duration-500"
              style={{ width: `${Math.min((consumed / goal) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-[#A7B2BE] mt-1">
            {Math.round((consumed / goal) * 100)}% of daily goal
          </p>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="scan" className="w-full">
        <TabsList
          data-ocid="nutrition.tab"
          className="w-full bg-[#111820] border border-white/5 p-1 h-auto"
        >
          <TabsTrigger
            value="scan"
            data-ocid="nutrition.scan.tab"
            className="flex-1 data-[state=active]:bg-brand data-[state=active]:text-brand-dark font-semibold py-2"
          >
            📷 Scan Food
          </TabsTrigger>
          <TabsTrigger
            value="log"
            data-ocid="nutrition.log.tab"
            className="flex-1 data-[state=active]:bg-brand data-[state=active]:text-brand-dark font-semibold py-2"
          >
            📋 Today&apos;s Log
          </TabsTrigger>
          <TabsTrigger
            value="weight"
            data-ocid="nutrition.weight.tab"
            className="flex-1 data-[state=active]:bg-brand data-[state=active]:text-brand-dark font-semibold py-2"
          >
            ⚖️ Weight Goal
          </TabsTrigger>
        </TabsList>

        {/* Scan Tab */}
        <TabsContent value="scan" className="space-y-4 mt-4">
          {!capturedImage ? (
            <Card className="border-white/5 bg-[#111820]">
              <CardContent className="pt-5 space-y-4">
                <div
                  className="relative w-full rounded-xl overflow-hidden bg-[#0a0f15]"
                  style={{ aspectRatio: "4/3" }}
                >
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`w-full h-full object-cover ${isActive ? "block" : "hidden"}`}
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  {!isActive && !error && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <div className="w-16 h-16 rounded-full bg-[#1a2330] flex items-center justify-center">
                        <Camera size={28} className="text-brand" />
                      </div>
                      <p className="text-sm text-[#A7B2BE]">
                        {isLoading ? "Starting camera..." : "Camera not active"}
                      </p>
                    </div>
                  )}
                  {error && (
                    <div
                      data-ocid="nutrition.camera.error_state"
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center"
                    >
                      <CameraOff size={32} className="text-red-400" />
                      <p className="text-sm text-red-400 font-medium">
                        {error.message}
                      </p>
                      <p className="text-xs text-[#A7B2BE]">
                        {error.type === "permission"
                          ? "Please allow camera access in your browser settings."
                          : "Try refreshing the page."}
                      </p>
                    </div>
                  )}
                  {isActive && isMobile && (
                    <button
                      type="button"
                      data-ocid="nutrition.camera.toggle"
                      onClick={() => switchCamera()}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      <FlipHorizontal size={16} />
                    </button>
                  )}
                </div>
                <div className="flex gap-3">
                  {!isActive ? (
                    <Button
                      data-ocid="nutrition.camera.primary_button"
                      className="flex-1 bg-brand hover:bg-brand-hover text-brand-dark font-bold h-12"
                      onClick={startCamera}
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-brand-dark/40 border-t-brand-dark rounded-full animate-spin" />
                          Starting...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <Camera size={18} /> Start Camera
                        </span>
                      )}
                    </Button>
                  ) : (
                    <>
                      <Button
                        data-ocid="nutrition.camera.secondary_button"
                        variant="outline"
                        className="border-white/10 text-[#A7B2BE] hover:text-white h-12"
                        onClick={stopCamera}
                      >
                        Stop
                      </Button>
                      <Button
                        data-ocid="nutrition.capture.primary_button"
                        className="flex-1 bg-brand hover:bg-brand-hover text-brand-dark font-bold h-12"
                        onClick={handleCapture}
                        disabled={isLoading}
                      >
                        <Camera size={18} className="mr-2" /> Capture
                      </Button>
                    </>
                  )}
                </div>
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/10" />
                  </div>
                  <div className="relative flex justify-center text-xs">
                    <span className="bg-[#111820] px-2 text-[#A7B2BE]">
                      or search directly
                    </span>
                  </div>
                </div>
                <FoodSelector
                  query={query}
                  setQuery={setQuery}
                  filtered={filtered}
                  selectedFood={selectedFood}
                  setSelectedFood={setSelectedFood}
                  multiplier={multiplier}
                  setMultiplier={setMultiplier}
                  onAdd={handleAddFood}
                />
              </CardContent>
            </Card>
          ) : (
            <Card className="border-white/5 bg-[#111820]">
              <CardContent className="pt-5 space-y-4">
                <div
                  className="relative rounded-xl overflow-hidden"
                  style={{ aspectRatio: "4/3" }}
                >
                  <img
                    src={capturedImage}
                    alt="Captured food"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    data-ocid="nutrition.capture.close_button"
                    onClick={resetCapture}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 flex items-center justify-center text-white hover:bg-black/80 transition-colors"
                  >
                    <X size={16} />
                  </button>
                  <div className="absolute bottom-3 left-3">
                    <Badge className="bg-brand text-brand-dark font-semibold text-xs">
                      📷 Photo captured
                    </Badge>
                  </div>
                </div>
                <p className="text-sm text-[#A7B2BE]">
                  Now search for the food you photographed:
                </p>
                <FoodSelector
                  query={query}
                  setQuery={setQuery}
                  filtered={filtered}
                  selectedFood={selectedFood}
                  setSelectedFood={setSelectedFood}
                  multiplier={multiplier}
                  setMultiplier={setMultiplier}
                  onAdd={handleAddFood}
                />
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Log Tab */}
        <TabsContent value="log" className="mt-4">
          <Card className="border-white/5 bg-[#111820]">
            <CardContent className="pt-5">
              {log.length === 0 ? (
                <div
                  data-ocid="nutrition.log.empty_state"
                  className="flex flex-col items-center gap-3 py-12 text-center"
                >
                  <div className="w-14 h-14 rounded-full bg-[#1a2330] flex items-center justify-center">
                    <Search size={22} className="text-[#A7B2BE]" />
                  </div>
                  <p className="text-[#A7B2BE] text-sm">
                    No foods logged today.
                  </p>
                  <p className="text-[#6B7888] text-xs">
                    Scan or search a food to get started.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  {log.map((entry, i) => (
                    <div
                      key={entry.id}
                      data-ocid={`nutrition.log.item.${i + 1}`}
                      className="flex items-center justify-between py-3 border-b border-white/5 last:border-0"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">
                          {entry.foodName}
                        </p>
                        <p className="text-xs text-[#A7B2BE]">
                          {entry.servingLabel}
                        </p>
                        <p className="text-xs text-[#6B7888] mt-0.5">
                          P: {entry.protein}g &nbsp; C: {entry.carbs}g &nbsp; F:{" "}
                          {entry.fat}g
                        </p>
                      </div>
                      <div className="flex items-center gap-3 ml-3">
                        <span className="text-brand font-bold text-sm whitespace-nowrap">
                          {entry.calories} kcal
                        </span>
                        <button
                          type="button"
                          data-ocid={`nutrition.log.delete_button.${i + 1}`}
                          onClick={() => handleDeleteEntry(entry.id)}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#A7B2BE] hover:text-red-400 hover:bg-red-400/10 transition-all"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-3">
                    <span className="text-sm font-bold text-white">Total</span>
                    <span className="text-brand font-black text-lg">
                      {consumed} kcal
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Weight Goal Tab */}
        <TabsContent value="weight" className="mt-4 space-y-4">
          {/* Eating status banner */}
          <div
            data-ocid="nutrition.weight.panel"
            className={`rounded-xl px-4 py-3 flex items-center gap-3 border ${
              eatingStatus.type === "under"
                ? "bg-red-500/10 border-red-500/30"
                : eatingStatus.type === "over"
                  ? "bg-yellow-500/10 border-yellow-500/30"
                  : "bg-green-500/10 border-green-500/30"
            }`}
          >
            {eatingStatus.type === "under" ? (
              <TrendingDown size={20} className="text-red-400 flex-shrink-0" />
            ) : eatingStatus.type === "over" ? (
              <TrendingUp size={20} className="text-yellow-400 flex-shrink-0" />
            ) : (
              <Check size={20} className="text-green-400 flex-shrink-0" />
            )}
            <div>
              <p
                className={`text-sm font-bold ${
                  eatingStatus.type === "under"
                    ? "text-red-400"
                    : eatingStatus.type === "over"
                      ? "text-yellow-400"
                      : "text-green-400"
                }`}
              >
                {eatingStatus.label}
              </p>
              <p className="text-xs text-[#A7B2BE]">{eatingStatus.detail}</p>
            </div>
          </div>

          {/* Set weight goals */}
          <Card className="border-white/5 bg-[#111820]">
            <CardContent className="pt-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Scale size={18} className="text-brand" />
                  <p className="text-sm font-bold text-white">Weight Goals</p>
                </div>
                {/* Unit toggle */}
                <div
                  data-ocid="nutrition.weight.toggle"
                  className="flex rounded-lg overflow-hidden border border-white/10"
                >
                  {(["lbs", "kg"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setWeightUnit(u)}
                      className={`px-3 py-1 text-xs font-bold transition-all ${
                        weightUnit === u
                          ? "bg-brand text-brand-dark"
                          : "bg-[#0d1520] text-[#A7B2BE] hover:text-white"
                      }`}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-[#A7B2BE] mb-1.5">
                    Current Weight ({weightUnit})
                  </p>
                  <Input
                    data-ocid="nutrition.weight.input"
                    type="number"
                    placeholder={`e.g. ${weightUnit === "lbs" ? "170" : "77"}`}
                    value={currentWeight}
                    onChange={(e) => setCurrentWeight(e.target.value)}
                    className="bg-[#0d1520] border-white/10 text-white placeholder:text-[#6B7888] h-11"
                  />
                </div>
                <div>
                  <p className="text-xs text-[#A7B2BE] mb-1.5">
                    Target Weight ({weightUnit})
                  </p>
                  <Input
                    data-ocid="nutrition.target.input"
                    type="number"
                    placeholder={`e.g. ${weightUnit === "lbs" ? "155" : "70"}`}
                    value={targetWeight}
                    onChange={(e) => setTargetWeight(e.target.value)}
                    className="bg-[#0d1520] border-white/10 text-white placeholder:text-[#6B7888] h-11"
                  />
                </div>
              </div>

              <Button
                data-ocid="nutrition.weight.save_button"
                className="w-full bg-brand hover:bg-brand-hover text-brand-dark font-bold h-11"
                onClick={saveWeightGoal}
              >
                {weightSaved ? (
                  <>
                    <Check size={16} className="mr-2" /> Saved!
                  </>
                ) : (
                  "Save Weight Goals"
                )}
              </Button>

              {/* Goal status card */}
              {weightGoalStatus && (
                <div
                  className={`rounded-xl p-4 border space-y-3 ${
                    weightGoalStatus.type === "cut"
                      ? "bg-blue-500/10 border-blue-500/20"
                      : weightGoalStatus.type === "bulk"
                        ? "bg-orange-500/10 border-orange-500/20"
                        : "bg-green-500/10 border-green-500/20"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p
                        className={`font-bold text-sm ${
                          weightGoalStatus.type === "cut"
                            ? "text-blue-400"
                            : weightGoalStatus.type === "bulk"
                              ? "text-orange-400"
                              : "text-green-400"
                        }`}
                      >
                        {weightGoalStatus.label}
                      </p>
                      <p className="text-xs text-[#A7B2BE]">
                        {weightGoalStatus.desc}
                      </p>
                    </div>
                    <Badge
                      className={`text-xs font-bold ${
                        weightGoalStatus.type === "cut"
                          ? "bg-blue-500/20 text-blue-300 border-blue-500/30"
                          : weightGoalStatus.type === "bulk"
                            ? "bg-orange-500/20 text-orange-300 border-orange-500/30"
                            : "bg-green-500/20 text-green-300 border-green-500/30"
                      }`}
                    >
                      {weightGoalStatus.suggestedCalories} kcal/day
                    </Badge>
                  </div>
                  <p className="text-xs text-[#A7B2BE]">
                    {weightGoalStatus.type === "cut"
                      ? `To lose weight, aim for ~${weightGoalStatus.suggestedCalories} kcal/day (a ~${goal - weightGoalStatus.suggestedCalories} kcal deficit).`
                      : weightGoalStatus.type === "bulk"
                        ? `To gain weight, aim for ~${weightGoalStatus.suggestedCalories} kcal/day (a ~${weightGoalStatus.suggestedCalories - goal} kcal surplus).`
                        : "You're at your target weight. Focus on maintaining your current calorie intake."}
                  </p>
                </div>
              )}

              {/* Weight progress */}
              {weightProgress !== null && weightLog.length > 0 && (
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <p className="text-xs text-[#A7B2BE] uppercase tracking-wide font-semibold">
                      Progress to Goal
                    </p>
                    <span className="text-xs font-bold text-brand">
                      {weightProgress}%
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-[#1e2a35] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand transition-all duration-700"
                      style={{ width: `${weightProgress}%` }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-[#6B7888]">
                      {weightLog[weightLog.length - 1]?.weight} {weightUnit}
                    </span>
                    <span className="text-xs text-[#6B7888]">
                      {targetWeight} {weightUnit}
                    </span>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Log today's weight */}
          <Card className="border-white/5 bg-[#111820]">
            <CardContent className="pt-5 space-y-4">
              <p className="text-sm font-bold text-white">
                Log Today&apos;s Weight
              </p>
              <div className="flex gap-3">
                <Input
                  data-ocid="nutrition.weight-log.input"
                  type="number"
                  placeholder={`Weight in ${weightUnit}...`}
                  value={todayWeightInput}
                  onChange={(e) => setTodayWeightInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && logTodayWeight()}
                  className="bg-[#0d1520] border-white/10 text-white placeholder:text-[#6B7888] h-11"
                />
                <Button
                  data-ocid="nutrition.weight-log.submit_button"
                  className="bg-brand hover:bg-brand-hover text-brand-dark font-bold h-11 px-5"
                  onClick={logTodayWeight}
                >
                  Log
                </Button>
              </div>

              {last7.length === 0 ? (
                <div
                  data-ocid="nutrition.weight-log.empty_state"
                  className="text-center py-6"
                >
                  <p className="text-[#A7B2BE] text-sm">
                    No weight entries yet.
                  </p>
                  <p className="text-[#6B7888] text-xs mt-1">
                    Log your weight daily to track progress.
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <WeightTrendChart entries={last7} unit={weightUnit} />
                  <p className="text-xs text-[#A7B2BE] uppercase tracking-wide font-semibold">
                    Last 7 Entries
                  </p>
                  {last7.map((entry, i) => (
                    <div
                      key={entry.date}
                      data-ocid={`nutrition.weight-log.item.${i + 1}`}
                      className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0"
                    >
                      <span className="text-xs text-[#A7B2BE]">
                        {new Date(`${entry.date}T12:00:00`).toLocaleDateString(
                          "en-US",
                          { weekday: "short", month: "short", day: "numeric" },
                        )}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {entry.weight}{" "}
                        <span className="text-xs text-[#A7B2BE] font-normal">
                          {weightUnit}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface FoodSelectorProps {
  query: string;
  setQuery: (q: string) => void;
  filtered: Food[];
  selectedFood: Food | null;
  setSelectedFood: (f: Food | null) => void;
  multiplier: number;
  setMultiplier: (m: number) => void;
  onAdd: () => void;
}

function FoodSelector({
  query,
  setQuery,
  filtered,
  selectedFood,
  setSelectedFood,
  multiplier,
  setMultiplier,
  onAdd,
}: FoodSelectorProps) {
  return (
    <div className="space-y-3">
      <div className="relative">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A7B2BE]"
        />
        <Input
          data-ocid="nutrition.food.search_input"
          placeholder="Search food..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelectedFood(null);
          }}
          className="pl-9 bg-[#0d1520] border-white/10 text-white placeholder:text-[#6B7888] h-11"
        />
      </div>

      {!selectedFood && filtered.length > 0 && (
        <div
          data-ocid="nutrition.food.list"
          className="rounded-xl border border-white/5 bg-[#0d1520] overflow-hidden max-h-52 overflow-y-auto"
        >
          {filtered.map((food, i) => (
            <button
              type="button"
              key={food.id}
              data-ocid={`nutrition.food.item.${i + 1}`}
              onClick={() => setSelectedFood(food)}
              className="w-full flex items-center justify-between px-4 py-2.5 hover:bg-white/5 transition-colors text-left border-b border-white/5 last:border-0"
            >
              <div>
                <p className="text-sm text-white font-medium">{food.name}</p>
                <p className="text-xs text-[#6B7888]">{food.serving}</p>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-semibold capitalize ${CATEGORY_COLORS[food.category]}`}
                >
                  {food.category}
                </span>
                <span className="text-brand text-sm font-bold">
                  {food.calories}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedFood && (
        <div
          data-ocid="nutrition.food.card"
          className="rounded-xl border border-brand/30 bg-[#0d1520] p-4 space-y-3"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="font-bold text-white">{selectedFood.name}</p>
              <p className="text-xs text-[#A7B2BE]">
                {selectedFood.serving} · {selectedFood.calories} kcal
              </p>
              <p className="text-xs text-[#6B7888] mt-0.5">
                P: {Math.round(selectedFood.protein * multiplier)}g
                &nbsp;·&nbsp; C: {Math.round(selectedFood.carbs * multiplier)}g
                &nbsp;·&nbsp; F: {Math.round(selectedFood.fat * multiplier)}g
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedFood(null)}
              className="text-[#A7B2BE] hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div>
            <p className="text-xs text-[#A7B2BE] mb-2">Serving size</p>
            <div data-ocid="nutrition.multiplier.toggle" className="flex gap-2">
              {MULTIPLIERS.map((m) => (
                <button
                  type="button"
                  key={m}
                  data-ocid="nutrition.multiplier.toggle"
                  onClick={() => setMultiplier(m)}
                  className={`flex-1 py-1.5 rounded-lg text-sm font-bold transition-all ${
                    multiplier === m
                      ? "bg-brand text-brand-dark"
                      : "bg-[#1a2330] text-[#A7B2BE] hover:bg-[#1e2a38]"
                  }`}
                >
                  {m}×
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-brand/10 border border-brand/20">
            <span className="text-sm text-[#A7B2BE]">Total calories</span>
            <span className="text-brand font-black text-lg">
              {Math.round(selectedFood.calories * multiplier)} kcal
            </span>
          </div>

          <Button
            data-ocid="nutrition.food.submit_button"
            className="w-full bg-brand hover:bg-brand-hover text-brand-dark font-bold h-11"
            onClick={onAdd}
          >
            <Plus size={16} className="mr-2" />
            Add to Log
          </Button>
        </div>
      )}
    </div>
  );
}
