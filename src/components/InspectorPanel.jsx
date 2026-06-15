/**
 * InspectorPanel.jsx — top-right detail card shown when a component
 * is clicked in the 3D scene. In compare mode it also names which
 * machine the part belongs to.
 */

import React from "react";
import { COLORS } from "../constants/theme.js";
import { panelStyle } from "../constants/uiStyles.js";
import { MODELS } from "../data/models/index.js";

export default function InspectorPanel({ selected, compareOn, onClose }) {
  if (!selected) return null;

  const model = MODELS[selected.model];
  const component = model?.components.find((c) => c.id === selected.id);
  if (!component) return null;

  return (
    <div
      style={panelStyle({
        position: "absolute",
        top: 96,
        right: 16,
        width: 270,
        padding: "14px 16px",
      })}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          {compareOn && (
            <div style={{ fontSize: 9, letterSpacing: "0.2em", color: COLORS.dim }}>
              {model.label.toUpperCase()}
            </div>
          )}
          <div style={{ fontSize: 13, color: COLORS.cyan, fontWeight: 600 }}>{component.name}</div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: COLORS.dim,
            cursor: "pointer",
            fontSize: 14,
            padding: 0,
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>

      <div style={{ fontSize: 12, lineHeight: 1.55, color: COLORS.text, marginTop: 8 }}>
        {component.blurb}
      </div>

      {component.spec && (
        <div
          style={{
            fontSize: 10,
            color: COLORS.amber,
            marginTop: 10,
            paddingTop: 8,
            borderTop: `1px solid ${COLORS.line}`,
            letterSpacing: "0.08em",
          }}
        >
          {component.spec}
        </div>
      )}
    </div>
  );
}
