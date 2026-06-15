/**
 * PlaybackEngine.js
 * Owns scenario playback time. The key trick for compare mode:
 * total duration is normalized to the model with the MOST steps, and
 * each instance maps overall progress onto its own step list — so two
 * machines with different step counts start and finish together.
 */

import { STEP_SECONDS } from "../constants/theme.js";

export class PlaybackEngine {
  constructor() {
    /** @type {string|null} */
    this.scenarioKey = null;
    this.elapsed = 0;
    this.playing = false;
    /** Step counts per instance, in instance order. */
    this.stepCounts = [];
  }

  /** Total scenario duration in seconds (sync'd to the longest model). */
  get totalDuration() {
    if (!this.scenarioKey || this.stepCounts.length === 0) return 1;
    return STEP_SECONDS * Math.max(...this.stepCounts);
  }

  /** Overall progress 0..1. */
  get progress() {
    return this.scenarioKey ? this.elapsed / this.totalDuration : 0;
  }

  /** True once playback has reached the end. */
  get finished() {
    return this.scenarioKey !== null && this.elapsed >= this.totalDuration;
  }

  /** Begin a scenario from t=0. */
  start(scenarioKey, stepCounts) {
    this.scenarioKey = scenarioKey;
    this.stepCounts = stepCounts;
    this.elapsed = 0;
    this.playing = true;
  }

  /** Stop and clear all playback state. */
  reset() {
    this.scenarioKey = null;
    this.stepCounts = [];
    this.elapsed = 0;
    this.playing = false;
  }

  /** Toggle pause; resuming from the end restarts from t=0. */
  togglePause() {
    if (!this.scenarioKey) return this.playing;
    if (!this.playing && this.finished) this.elapsed = 0;
    this.playing = !this.playing;
    return this.playing;
  }

  /** Jump to a fraction of total duration (scrub) and resume playing. */
  seek(fraction) {
    if (!this.scenarioKey) return;
    this.elapsed = Math.max(0, Math.min(fraction, 0.999)) * this.totalDuration;
    this.playing = true;
  }

  /**
   * Advance time by dt seconds.
   * @returns {boolean} true if playback just finished this frame.
   */
  advance(dt) {
    if (!this.playing || !this.scenarioKey) return false;
    this.elapsed = Math.min(this.elapsed + dt, this.totalDuration);
    if (this.finished) {
      this.playing = false;
      return true;
    }
    return false;
  }

  /**
   * Map overall progress onto one instance's step list.
   * @param {number} instanceIndex
   * @returns {{index: number, within: number}} current step + 0..1 progress inside it.
   */
  stepStateFor(instanceIndex) {
    const stepCount = this.stepCounts[instanceIndex] || 1;
    const stepFloat = Math.min(this.progress * stepCount, stepCount - 0.0001);
    const index = Math.floor(stepFloat);
    return { index, within: stepFloat - index };
  }
}
