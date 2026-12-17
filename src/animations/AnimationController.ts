import { speedToIntervalMs } from "./easing";

export interface AnimationControllerCallbacks {
  getSpeed: () => number;
  onTickStep: () => boolean; // returns true if more steps remain, false if finished
  onFinish: () => void;
}

/**
 * Controlled requestAnimationFrame scheduler that guarantees each step advances
 * sequentially and synchronously with the precomputed trace, never skipping steps
 * or firing orphaned timers.
 */
export class AnimationController {
  private rafId: number | null = null;
  private lastTickTime = 0;
  private running = false;
  private readonly callbacks: AnimationControllerCallbacks;

  constructor(callbacks: AnimationControllerCallbacks) {
    this.callbacks = callbacks;
  }

  public start(): void {
    if (this.running) return;
    this.running = true;
    this.lastTickTime = performance.now();

    const loop = (now: number) => {
      if (!this.running) return;

      const intervalMs = speedToIntervalMs(this.callbacks.getSpeed());
      const elapsed = now - this.lastTickTime;

      if (elapsed >= intervalMs) {
        // Reset anchor cleanly to avoid burst-skipping multiple steps on tab switch
        this.lastTickTime = now;
        const hasMore = this.callbacks.onTickStep();
        if (!hasMore) {
          this.stop();
          this.callbacks.onFinish();
          return;
        }
      }

      this.rafId = requestAnimationFrame(loop);
    };

    this.rafId = requestAnimationFrame(loop);
  }

  public stop(): void {
    this.running = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  public isRunning(): boolean {
    return this.running;
  }
}
