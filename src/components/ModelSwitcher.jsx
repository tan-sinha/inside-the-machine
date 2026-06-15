/**
 * ModelSwitcher.jsx — top-center control strip:
 * model chips, the ⇄ Compare toggle, the "vs" row (compare mode only)
 * and the ▤ Specs overlay button.
 */

import React from "react";
import { COLORS } from "../constants/theme.js";
import { chipStyle, panelStyle } from "../constants/uiStyles.js";
import { MODELS, MODEL_KEYS } from "../data/models/index.js";

export default function ModelSwitcher({
  modelKey,
  compareKey,
  compareOn,
  onSelectModel,
  onSelectCompare,
  onToggleCompare,
  onShowSpecs,
}) {
  return (
    <div
      style={{
        position: "absolute",
        top: 14,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: 4,
        alignItems: "center",
      }}
    >
      <div
        style={panelStyle({
          display: "flex",
          gap: 4,
          padding: 4,
          flexWrap: "wrap",
          justifyContent: "center",
        })}
      >
        {MODEL_KEYS.map((key) => (
          <button key={key} onClick={() => onSelectModel(key)} style={chipStyle(modelKey === key)}>
            {MODELS[key].label}
          </button>
        ))}
        <button
          onClick={onToggleCompare}
          style={{
            ...chipStyle(compareOn),
            borderLeft: `1px solid ${COLORS.line}`,
            borderRadius: 0,
            paddingLeft: 12,
          }}
        >
          ⇄ Compare
        </button>
        <button onClick={onShowSpecs} style={chipStyle(false)}>
          ▤ Specs
        </button>
      </div>

      {compareOn && (
        <div
          style={panelStyle({
            display: "flex",
            gap: 4,
            padding: 4,
            alignItems: "center",
            flexWrap: "wrap",
            justifyContent: "center",
          })}
        >
          <span style={{ fontSize: 10, color: COLORS.dim, padding: "0 6px" }}>vs</span>
          {MODEL_KEYS.filter((key) => key !== modelKey).map((key) => (
            <button key={key} onClick={() => onSelectCompare(key)} style={chipStyle(compareKey === key)}>
              {MODELS[key].label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
