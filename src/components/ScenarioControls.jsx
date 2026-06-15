/**
 * ScenarioControls.jsx — left rail: the five signal scenarios,
 * the exploded-view toggle and the pause/resume button.
 */

import React from "react";
import { COLORS } from "../constants/theme.js";
import { buttonStyle } from "../constants/uiStyles.js";
import { SCENARIO_KEYS, SCENARIO_META } from "../data/models/index.js";

export default function ScenarioControls({
  scenarioKey,
  playing,
  exploded,
  compareOn,
  onStartScenario,
  onToggleExploded,
  onTogglePause,
}) {
  return (
    <div
      style={{
        position: "absolute",
        top: compareOn ? 130 : 96,
        left: 16,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        maxWidth: 195,
      }}
    >
      <div style={{ fontSize: 9, letterSpacing: "0.2em", color: COLORS.dim, marginBottom: 2 }}>
        {compareOn ? "RUN SYNCED" : "RUN A SIGNAL"}
      </div>

      {SCENARIO_KEYS.map((key) => (
        <button key={key} onClick={() => onStartScenario(key)} style={buttonStyle(scenarioKey === key)}>
          <span style={{ marginRight: 8 }}>{SCENARIO_META[key].icon}</span>
          {SCENARIO_META[key].label}
        </button>
      ))}

      <button onClick={onToggleExploded} style={{ ...buttonStyle(exploded), marginTop: 10 }}>
        {exploded ? "▣ Assemble" : "▢ Exploded view"}
      </button>

      {scenarioKey && (
        <button onClick={onTogglePause} style={buttonStyle(false)}>
          {playing ? "❚❚ Pause" : "▶ Resume"}
        </button>
      )}
    </div>
  );
}
