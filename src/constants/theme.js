/**
 * theme.js
 * Single source of truth for colors, typography and timing.
 * Used by both the React UI (inline styles) and the Three.js scene
 * so the 3D world and the chrome around it always match.
 */

export const COLORS = {
  background: "#0c1416",
  panel: "rgba(14, 24, 27, 0.93)",
  line: "#23393d",
  copper: "#d98e4a", // completed / structural accents (PCB-trace copper)
  amber: "#ffb86b", // live signal pulses and active highlights
  cyan: "#6fe0d0", // component glow + inspector titles
  text: "#e9e2d4",
  dim: "#8da3a2",
};

export const FONT_MONO =
  "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

/** Seconds each scenario step takes (travel + dwell). */
export const STEP_SECONDS = 3.4;

/** Fan idle vs. thermal-scenario spin speeds (radians/frame, eased). */
export const FAN_SPEED = { idle: 0.12, thermal: 0.9 };
