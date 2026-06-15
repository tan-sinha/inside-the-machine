/**
 * HeaderBar.jsx — top-left title block and usage hints.
 */

import React from "react";
import { COLORS } from "../constants/theme.js";
import { MODELS } from "../data/models/index.js";

export default function HeaderBar({ modelKey, compareKey, compareOn }) {
  const subtitle = compareOn
    ? `${MODELS[modelKey].label} vs ${MODELS[compareKey].label}`
    : MODELS[modelKey].subtitle;

  return (
    <div style={{ position: "absolute", top: 14, left: 16, pointerEvents: "none", maxWidth: 230 }}>
      <div style={{ fontSize: 11, letterSpacing: "0.25em", color: COLORS.copper }}>
        INSIDE THE MACHINE
      </div>
      <div style={{ fontSize: 10, color: COLORS.dim, marginTop: 3 }}>{subtitle}</div>
      <div style={{ fontSize: 10, color: COLORS.dim, marginTop: 2 }}>
        drag to orbit · scroll to zoom · click a part
      </div>
    </div>
  );
}
