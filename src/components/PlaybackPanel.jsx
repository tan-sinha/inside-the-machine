/**
 * PlaybackPanel.jsx — bottom panel during playback:
 * a click-to-scrub progress bar (width driven imperatively via barRef to
 * avoid re-rendering 60×/sec) and one narration column per machine.
 */

import React from "react";
import { COLORS } from "../constants/theme.js";
import { panelStyle } from "../constants/uiStyles.js";
import { MODELS, componentName } from "../data/models/index.js";

export default function PlaybackPanel({
  activeKeys,
  scenarioKey,
  stepIndices,
  playing,
  compareOn,
  barRef,
  onSeek,
}) {
  if (!scenarioKey) return null;

  return (
    <div
      style={panelStyle({
        position: "absolute",
        left: 16,
        right: 16,
        bottom: 14,
        padding: "12px 14px",
        maxWidth: 920,
        margin: "0 auto",
      })}
    >
      {/* Seekable progress bar — bar width updated outside React. */}
      <div
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          onSeek((e.clientX - rect.left) / rect.width);
        }}
        style={{
          height: 7,
          borderRadius: 4,
          background: COLORS.line,
          cursor: "pointer",
          marginBottom: 10,
          overflow: "hidden",
        }}
      >
        <div
          ref={barRef}
          style={{
            height: "100%",
            width: "0%",
            background: `linear-gradient(90deg, ${COLORS.copper}, ${COLORS.amber})`,
            borderRadius: 4,
          }}
        />
      </div>

      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {activeKeys.map((key, i) => {
          const steps = MODELS[key].scenarios[scenarioKey].steps;
          const index = Math.min(stepIndices[i] ?? 0, steps.length - 1);
          const step = steps[index];
          return (
            <div key={key} style={{ flex: "1 1 280px", minWidth: 260 }}>
              <div style={{ fontSize: 11, color: COLORS.amber, letterSpacing: "0.12em" }}>
                {compareOn && (
                  <span style={{ color: COLORS.cyan, marginRight: 8 }}>
                    {MODELS[key].label.toUpperCase()}
                  </span>
                )}
                {String(index + 1).padStart(2, "0")}/{String(steps.length).padStart(2, "0")} ·{" "}
                {step.title.toUpperCase()}
                <span style={{ color: COLORS.dim, marginLeft: 8, fontSize: 10 }}>
                  {componentName(MODELS[key], step.from)} → {componentName(MODELS[key], step.to)}
                </span>
              </div>
              <div style={{ fontSize: compareOn ? 12 : 13, lineHeight: 1.5, marginTop: 5 }}>
                {step.text}
              </div>
            </div>
          );
        })}
      </div>

      {!playing && (
        <div style={{ fontSize: 10, color: COLORS.dim, marginTop: 8 }}>
          {compareOn
            ? "Click the bar to scrub both machines in sync · ▶ to replay."
            : "Click the bar to scrub · ▶ to replay · or try the same signal on another model."}
        </div>
      )}
    </div>
  );
}
