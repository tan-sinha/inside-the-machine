/**
 * uiStyles.js
 * Shared inline-style factories so every panel/button looks identical.
 * (Inline styles keep the project dependency-free; swap for CSS modules
 * or Tailwind later without touching component logic.)
 */

import { COLORS, FONT_MONO } from "./theme.js";

/** Large left-rail action button (scenarios, exploded view, pause). */
export function buttonStyle(active) {
  return {
    fontFamily: FONT_MONO,
    fontSize: 12,
    textAlign: "left",
    cursor: "pointer",
    padding: "9px 12px",
    borderRadius: 6,
    background: active ? "rgba(217,142,74,0.16)" : "rgba(14,24,27,0.85)",
    border: `1px solid ${active ? COLORS.copper : COLORS.line}`,
    color: active ? COLORS.amber : COLORS.text,
    transition: "all 0.2s",
  };
}

/** Compact top-bar chip (model switcher, compare, specs). */
export function chipStyle(active) {
  return {
    fontFamily: FONT_MONO,
    fontSize: 11,
    cursor: "pointer",
    padding: "7px 10px",
    borderRadius: 5,
    border: "none",
    background: active ? "rgba(217,142,74,0.2)" : "transparent",
    color: active ? COLORS.amber : COLORS.dim,
    transition: "all 0.2s",
  };
}

/** Frosted floating panel used by playback, inspector and overlays. */
export function panelStyle(extra = {}) {
  return {
    background: COLORS.panel,
    border: `1px solid ${COLORS.line}`,
    borderRadius: 8,
    backdropFilter: "blur(6px)",
    ...extra,
  };
}
