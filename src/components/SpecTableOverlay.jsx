/**
 * SpecTableOverlay.jsx — modal spec sheet comparing all five machines.
 * Click anywhere outside the table (or ×) to close.
 */

import React from "react";
import { COLORS, FONT_MONO } from "../constants/theme.js";
import { panelStyle } from "../constants/uiStyles.js";
import { MODELS, MODEL_KEYS } from "../data/models/index.js";
import { SPEC_ROWS, SPEC_FOOTNOTE } from "../data/specTable.js";

const headerCellStyle = {
  textAlign: "left",
  padding: "8px 10px",
  color: COLORS.cyan,
  fontSize: 11,
  borderBottom: `1px solid ${COLORS.line}`,
  whiteSpace: "nowrap",
};

const cellStyle = (isLabel) => ({
  padding: "8px 10px",
  fontSize: 11,
  lineHeight: 1.45,
  color: isLabel ? COLORS.amber : COLORS.text,
  borderBottom: `1px solid ${COLORS.line}`,
  verticalAlign: "top",
  whiteSpace: isLabel ? "nowrap" : "normal",
});

export default function SpecTableOverlay({ open, onClose }) {
  if (!open) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(8,14,16,0.78)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 20,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={panelStyle({
          maxWidth: 860,
          maxHeight: "84vh",
          overflow: "auto",
          padding: "18px 20px",
          fontFamily: FONT_MONO,
        })}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <div style={{ fontSize: 12, letterSpacing: "0.2em", color: COLORS.copper }}>
            SPEC SHEET · FIVE MACHINES, FIVE PHILOSOPHIES
          </div>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: COLORS.dim,
              cursor: "pointer",
              fontSize: 16,
            }}
          >
            ×
          </button>
        </div>

        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={headerCellStyle}> </th>
              {MODEL_KEYS.map((key) => (
                <th key={key} style={headerCellStyle}>
                  {MODELS[key].label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SPEC_ROWS.map(([label, ...values]) => (
              <tr key={label}>
                <td style={cellStyle(true)}>{label}</td>
                {values.map((value, i) => (
                  <td key={MODEL_KEYS[i]} style={cellStyle(false)}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ fontSize: 10, color: COLORS.dim, marginTop: 12, lineHeight: 1.6 }}>
          {SPEC_FOOTNOTE}
        </div>
      </div>
    </div>
  );
}
