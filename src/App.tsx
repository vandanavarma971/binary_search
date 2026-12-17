import { motion, MotionConfig } from "framer-motion";
import {
  FlaskConical,
  Keyboard,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { AnimationController } from "./animations/AnimationController";
import { prefersReducedMotion } from "./animations/easing";
import { AlgorithmSelector } from "./components/AlgorithmSelector";
import { ArrayVisualizer } from "./components/ArrayVisualizer";
import { CodeViewer } from "./components/CodeViewer";
import { ComparisonPanel } from "./components/ComparisonPanel";
import { EducationalSections } from "./components/EducationalSections";
import { IdeaPanel } from "./components/IdeaPanel";
import { ResultPanel } from "./components/ResultPanel";
import { SearchControls } from "./components/SearchControls";
import { StepExplainer } from "./components/StepExplainer";
import { getActiveStep, useSearchStore } from "./store/searchStore";

export default function App() {
  const algorithm = useSearchStore((s) => s.algorithm);
  const learningMode = useSearchStore((s) => s.learningMode);
  const theme = useSearchStore((s) => s.theme);
  const reducedMotion = useSearchStore((s) => s.reducedMotion);
  const showExplanation = useSearchStore((s) => s.showExplanation);
  const arrayValues = useSearchStore((s) => s.arrayValues);
  const target = useSearchStore((s) => s.target);
  const traceResult = useSearchStore((s) => s.traceResult);
  const linearCompareResult = useSearchStore((s) => s.linearCompareResult);
  const binaryCompareResult = useSearchStore((s) => s.binaryCompareResult);
  const currentStepIndex = useSearchStore((s) => s.currentStepIndex);
  const compareStepIndex = useSearchStore((s) => s.compareStepIndex);
  const isPlaying = useSearchStore((s) => s.isPlaying);

  const setAlgorithm = useSearchStore((s) => s.setAlgorithm);
  const setLearningMode = useSearchStore((s) => s.setLearningMode);
  const toggleTheme = useSearchStore((s) => s.toggleTheme);
  const setReducedMotion = useSearchStore((s) => s.setReducedMotion);
  const toggleShowExplanation = useSearchStore((s) => s.toggleShowExplanation);
  const sortCurrentArray = useSearchStore((s) => s.sortCurrentArray);
  const goToStep = useSearchStore((s) => s.goToStep);

  const controllerRef = useRef<AnimationController | null>(null);

  // Sync Tailwind dark class with store theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Respect OS reduced-motion preference on startup
  useEffect(() => {
    if (prefersReducedMotion()) {
      setReducedMotion(true);
    }
  }, [setReducedMotion]);

  // Controlled requestAnimationFrame playback loop synchronized with trace
  useEffect(() => {
    if (!controllerRef.current) {
      controllerRef.current = new AnimationController({
        getSpeed: () => useSearchStore.getState().speed,
        onTickStep: () => useSearchStore.getState().nextStep(),
        onFinish: () => useSearchStore.getState().pause(),
      });
    }

    const controller = controllerRef.current;
    if (isPlaying) {
      controller.start();
    } else {
      controller.stop();
    }

    return () => {
      controller.stop();
    };
  }, [isPlaying]);

  // Keyboard shortcuts: Space (Play/Pause), ArrowRight (Next), ArrowLeft (Prev), R (Reset)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        el &&
        (el.tagName === "INPUT" ||
          el.tagName === "TEXTAREA" ||
          el.tagName === "SELECT" ||
          el.isContentEditable)
      ) {
        return;
      }

      if (e.code === "Space") {
        e.preventDefault();
        const state = useSearchStore.getState();
        if (state.learningMode === "step") {
          state.nextStep();
        } else {
          state.togglePlayPause();
        }
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        useSearchStore.getState().nextStep();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        useSearchStore.getState().prevStep();
      } else if (e.key === "r" || e.key === "R") {
        if (!e.ctrlKey && !e.metaKey && !e.altKey) {
          e.preventDefault();
          useSearchStore.getState().resetSimulation();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const activeStep = getActiveStep(traceResult.steps, currentStepIndex);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div className="relative min-h-screen bg-slate-100 text-slate-900 dark:bg-[#060914] dark:text-slate-100 transition-colors overflow-x-clip">
        {/* Ambient background glow accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden -z-0"
        >
          <div className="absolute -top-32 -left-24 w-96 h-96 rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-3xl animate-pulse-glow" />
          <div className="absolute top-1/3 -right-28 w-[28rem] h-[28rem] rounded-full bg-fuchsia-500/15 dark:bg-purple-600/15 blur-3xl animate-pulse-glow" />
          <div className="absolute -bottom-32 left-1/3 w-96 h-96 rounded-full bg-indigo-500/15 dark:bg-indigo-500/10 blur-3xl" />
        </div>

        {/* Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/90 dark:border-indigo-500/25 bg-white/85 dark:bg-[#080d1e]/85 backdrop-blur-xl">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <motion.div
                whileHover={{ rotate: 8, scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-400 via-indigo-600 to-fuchsia-600 flex items-center justify-center text-white shadow-lg shadow-indigo-500/30"
              >
                <FlaskConical className="w-5 h-5" />
              </motion.div>
              <div>
                <h1 className="text-lg sm:text-xl font-black tracking-tight flex flex-wrap items-center gap-2">
                  <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 dark:from-cyan-300 dark:via-indigo-300 dark:to-fuchsia-300 bg-clip-text text-transparent">
                    Search Lab Workshop - Dr. Vandana Varma
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 text-indigo-700 dark:text-cyan-200 border border-indigo-400/40">
                    DSA Playground
                  </span>
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Interactive step-by-step visualization of Linear Search & Binary Search
                </p>
              </div>
            </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Keyboard shortcuts hint */}
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-lab-surface border border-slate-200 dark:border-lab-border text-[11px] text-slate-600 dark:text-slate-300">
              <Keyboard className="w-3.5 h-3.5 text-purple-500" />
              <span>
                <kbd className="font-mono font-bold">Space</kbd> Play/Pause
              </span>
              <span>•</span>
              <span>
                <kbd className="font-mono font-bold">←</kbd>/<kbd className="font-mono font-bold">→</kbd> Step
              </span>
              <span>•</span>
              <span>
                <kbd className="font-mono font-bold">R</kbd> Reset
              </span>
            </div>

            <button
              type="button"
              onClick={() => setReducedMotion(!reducedMotion)}
              aria-pressed={reducedMotion}
              title="Toggle reduced motion"
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors ${
                reducedMotion
                  ? "bg-purple-500/15 border-purple-500/40 text-purple-700 dark:text-purple-200"
                  : "bg-white dark:bg-lab-surface border-slate-200 dark:border-lab-border text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {reducedMotion ? "Reduced Motion" : "Smooth Motion"}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle light or dark theme"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-600" />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Three-Pane Laboratory */}
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 py-5 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT PANE: Controls & Learning */}
          <aside className="lg:col-span-3 space-y-4">
            <IdeaPanel />

            <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface p-4 shadow-sm space-y-4">
              <AlgorithmSelector
                algorithm={algorithm}
                learningMode={learningMode}
                onSelectAlgorithm={setAlgorithm}
                onSelectMode={setLearningMode}
              />
              <SearchControls learningMode={learningMode} />
            </div>
          </aside>

          {/* CENTER PANE: Interactive Array Visualization */}
          <section className="lg:col-span-6 space-y-4">
            {learningMode === "compare" ? (
              <ComparisonPanel
                arrayValues={arrayValues}
                target={target}
                linearResult={linearCompareResult}
                binaryResult={binaryCompareResult}
                compareStepIndex={compareStepIndex}
                reducedMotion={reducedMotion}
                onSortArray={sortCurrentArray}
              />
            ) : (
              <>
                <ArrayVisualizer
                  algorithm={algorithm}
                  arrayValues={arrayValues}
                  target={target}
                  traceResult={traceResult}
                  activeStep={activeStep}
                  stepIndex={currentStepIndex}
                  reducedMotion={reducedMotion}
                  onSortArray={sortCurrentArray}
                />

                {/* Step Timeline Inspector (click any executed step to jump directly) */}
                {traceResult.steps.length > 0 && !traceResult.error && (
                  <div className="rounded-2xl border border-slate-200 dark:border-lab-border bg-white dark:bg-lab-surface p-4 shadow-sm">
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Execution Trace Timeline (Inspect Any Step)
                      </span>
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {traceResult.steps.length} total step(s)
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {traceResult.steps.map((step, idx) => {
                        const isActive = idx === currentStepIndex;
                        const isPast = idx < currentStepIndex;
                        return (
                          <motion.button
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.94 }}
                            key={step.stepNumber}
                            type="button"
                            onClick={() => goToStep(idx)}
                            title={step.action}
                            className={`px-2.5 py-1 rounded-xl font-mono text-xs font-bold border transition-colors ${
                              isActive
                                ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-400 shadow-md shadow-indigo-500/25"
                                : step.status === "found" && (isActive || isPast)
                                ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-200 border-emerald-500/40"
                                : isPast
                                ? "bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700"
                                : "bg-slate-50 dark:bg-lab-navy text-slate-500 dark:text-slate-400 border-slate-200 dark:border-lab-border hover:border-indigo-400"
                            }`}
                          >
                            #{step.stepNumber}
                            {step.currentIndex >= 0 ? ` [${step.currentIndex}]` : ""}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}
          </section>

          {/* RIGHT PANE: Learning Insights */}
          <aside className="lg:col-span-3 space-y-4">
            <StepExplainer
              algorithm={learningMode === "compare" ? "binary" : algorithm}
              activeStep={
                learningMode === "compare"
                  ? getActiveStep(
                      binaryCompareResult.steps,
                      Math.min(compareStepIndex, binaryCompareResult.steps.length - 1)
                    ) ??
                    getActiveStep(
                      linearCompareResult.steps,
                      Math.min(compareStepIndex, linearCompareResult.steps.length - 1)
                    )
                  : activeStep
              }
              target={target}
              showExplanation={showExplanation}
              onToggleExplanation={
                learningMode === "step" ? toggleShowExplanation : undefined
              }
            />

            <CodeViewer
              algorithm={learningMode === "compare" ? "binary" : algorithm}
              activeStep={
                learningMode === "compare"
                  ? getActiveStep(
                      binaryCompareResult.steps,
                      Math.min(compareStepIndex, binaryCompareResult.steps.length - 1)
                    )
                  : activeStep
              }
            />

            <ResultPanel
              algorithm={learningMode === "compare" ? "binary" : algorithm}
              arrayLength={arrayValues.length}
              target={target}
              traceResult={
                learningMode === "compare" ? binaryCompareResult : traceResult
              }
              activeStep={
                learningMode === "compare"
                  ? getActiveStep(
                      binaryCompareResult.steps,
                      Math.min(compareStepIndex, binaryCompareResult.steps.length - 1)
                    )
                  : activeStep
              }
              stepIndex={
                learningMode === "compare"
                  ? Math.min(compareStepIndex, binaryCompareResult.steps.length - 1)
                  : currentStepIndex
              }
            />
          </aside>
        </div>

        {/* Educational Knowledge Check & Real-World Applications */}
        <EducationalSections />
      </main>
    </div>
    </MotionConfig>
  );
}
