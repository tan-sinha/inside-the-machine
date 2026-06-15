/**
 * App.jsx — top-level component.
 *
 * Division of labor:
 *   · SceneManager (a ref, not state) owns the 60 fps Three.js world.
 *   · React owns UI state: which model(s), which scenario, what's
 *     selected, overlays — things that change at human speed.
 *   · High-frequency progress updates bypass React entirely: the
 *     SceneManager writes the bar width through `barRef`.
 *
 * The SceneManager is rebuilt whenever the set of machines on stage
 * changes (model switch, compare partner switch, compare on/off).
 */

import React, { useEffect, useRef, useState } from "react";
import { COLORS, FONT_MONO } from "./constants/theme.js";
import { MODEL_KEYS } from "./data/models/index.js";
import { SceneManager } from "./three/SceneManager.js";
import HeaderBar from "./components/HeaderBar.jsx";
import ModelSwitcher from "./components/ModelSwitcher.jsx";
import ScenarioControls from "./components/ScenarioControls.jsx";
import PlaybackPanel from "./components/PlaybackPanel.jsx";
import InspectorPanel from "./components/InspectorPanel.jsx";
import SpecTableOverlay from "./components/SpecTableOverlay.jsx";

export default function App() {
  // — machines on stage —
  const [modelKey, setModelKey] = useState("inspiron");
  const [compareKey, setCompareKey] = useState("macbook");
  const [compareOn, setCompareOn] = useState(false);

  // — playback + interaction state —
  const [scenarioKey, setScenarioKey] = useState(null);
  const [stepIndices, setStepIndices] = useState([0, 0]);
  const [playing, setPlaying] = useState(false);
  const [selected, setSelected] = useState(null); // {model, id} | null
  const [exploded, setExploded] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);

  const mountRef = useRef(null);
  const sceneManagerRef = useRef(null);
  const barRef = useRef(null);

  const activeKeys = compareOn ? [modelKey, compareKey] : [modelKey];

  // (Re)create the 3D world when the set of machines changes.
  useEffect(() => {
    const manager = new SceneManager(mountRef.current, {
      onSelect: setSelected,
      onStepIndices: setStepIndices,
      onProgress: (progress) => {
        if (barRef.current) barRef.current.style.width = `${progress * 100}%`;
      },
      onPlayStateChange: setPlaying,
    });
    manager.loadModels(compareOn ? [modelKey, compareKey] : [modelKey]);
    sceneManagerRef.current = manager;

    // Reset playback-related UI whenever the stage is rebuilt.
    setScenarioKey(null);
    setStepIndices([0, 0]);
    setSelected(null);

    return () => manager.dispose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modelKey, compareKey, compareOn]);

  // Keep the manager's exploded flag in sync.
  useEffect(() => {
    sceneManagerRef.current?.setExploded(exploded);
  }, [exploded]);

  // — UI event handlers —

  const handleStartScenario = (key) => {
    setScenarioKey(key);
    setStepIndices([0, 0]);
    sceneManagerRef.current?.startScenario(key);
  };

  const handleToggleCompare = () => {
    setCompareOn((on) => {
      if (!on && compareKey === modelKey) {
        // Ensure the compare partner differs from the primary model.
        setCompareKey(MODEL_KEYS.find((key) => key !== modelKey));
      }
      return !on;
    });
  };

  const handleSelectModel = (key) => {
    setModelKey(key);
    if (compareOn && key === compareKey) {
      setCompareKey(MODEL_KEYS.find((other) => other !== key));
    }
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
        background: COLORS.background,
        color: COLORS.text,
        fontFamily: FONT_MONO,
      }}
    >
      {/* Three.js canvas mount */}
      <div ref={mountRef} style={{ position: "absolute", inset: 0 }} />

      <HeaderBar modelKey={modelKey} compareKey={compareKey} compareOn={compareOn} />

      <ModelSwitcher
        modelKey={modelKey}
        compareKey={compareKey}
        compareOn={compareOn}
        onSelectModel={handleSelectModel}
        onSelectCompare={setCompareKey}
        onToggleCompare={handleToggleCompare}
        onShowSpecs={() => setShowSpecs(true)}
      />

      <ScenarioControls
        scenarioKey={scenarioKey}
        playing={playing}
        exploded={exploded}
        compareOn={compareOn}
        onStartScenario={handleStartScenario}
        onToggleExploded={() => setExploded((value) => !value)}
        onTogglePause={() => sceneManagerRef.current?.togglePause()}
      />

      <InspectorPanel selected={selected} compareOn={compareOn} onClose={() => setSelected(null)} />

      <PlaybackPanel
        activeKeys={activeKeys}
        scenarioKey={scenarioKey}
        stepIndices={stepIndices}
        playing={playing}
        compareOn={compareOn}
        barRef={barRef}
        onSeek={(fraction) => sceneManagerRef.current?.seek(fraction)}
      />

      <SpecTableOverlay open={showSpecs} onClose={() => setShowSpecs(false)} />
    </div>
  );
}
