/**
 * index.js (models)
 * Central registry of all laptop models plus the shared scenario
 * vocabulary. Every model implements the same five scenario keys
 * so compare mode can run them in sync — each with its own steps.
 */

import inspiron from "./inspiron.js";
import precision from "./precision.js";
import thinkpad from "./thinkpad.js";
import macbook from "./macbook.js";
import chromebook from "./chromebook.js";

export const MODELS = { inspiron, precision, thinkpad, macbook, chromebook };

export const MODEL_KEYS = Object.keys(MODELS);

/** Scenario keys every model must implement (enforced by convention). */
export const SCENARIO_KEYS = ["keypress", "newtab", "savefile", "thermal", "boot"];

/** Display metadata for the scenario buttons (model-agnostic labels). */
export const SCENARIO_META = {
  keypress: { label: "Press a key", icon: "⌨" },
  newtab: { label: "Open a new tab", icon: "🗗" },
  savefile: { label: "Save a file", icon: "💾" },
  thermal: { label: "Heat up", icon: "🌡" },
  boot: { label: "Power on", icon: "⏻" },
};

/** Convenience: short display name for a component id within a model. */
export function componentName(model, id) {
  const component = model.components.find((c) => c.id === id);
  return component ? component.name.split(" (")[0].split(" ·")[0] : id;
}
