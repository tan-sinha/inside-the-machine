/**
 * ModelInstance.js
 * One laptop model placed in the scene: all component groups, decorative
 * traces/wires, and its own signal pulse + active-path line. Compare mode
 * simply creates two instances at different x offsets and scales.
 *
 * Everything (pulse included) lives inside `this.root`, so positions are
 * in model-local coordinates and offset/scale come for free.
 */

import * as THREE from "three";
import { COLORS } from "../constants/theme.js";
import { ComponentFactory } from "./ComponentFactory.js";
import { createLabelSprite } from "./textures.js";

/** Fraction of each step spent traveling; the rest is dwell time. */
const TRAVEL_FRACTION = 0.8;

/** Quadratic ease-in-out used for pulse travel. */
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export class ModelInstance {
  /**
   * @param {THREE.Scene} scene
   * @param {object} modelDef  Model data module (components, traces, ...).
   * @param {string} modelKey  Registry key, e.g. "thinkpad".
   * @param {{offsetX?: number, scale?: number}} placement
   */
  constructor(scene, modelDef, modelKey, { offsetX = 0, scale = 1 } = {}) {
    this.scene = scene;
    this.modelDef = modelDef;
    this.modelKey = modelKey;

    this.root = new THREE.Group();
    this.root.position.x = offsetX;
    this.root.scale.setScalar(scale);
    scene.add(this.root);

    /** @type {Record<string, {group: THREE.Group, mainMesh: THREE.Mesh}>} */
    this.meshes = {};
    /** @type {THREE.Group[]} */
    this.fanBladeGroups = [];

    this._buildComponents();
    this._buildWires();
    this._buildTraces();
    this._buildPulse();

    // Per-step curve cache so the bezier is rebuilt only on step change.
    this._activeLine = null;
    this._curveCache = null;
    this._curveKey = "";
  }

  // ——— construction ———

  _buildComponents() {
    this.modelDef.components.forEach((def) => {
      const { group, mainMesh, fanBlades } = ComponentFactory.build(def);
      if (fanBlades) this.fanBladeGroups.push(fanBlades);
      this.root.add(group);
      this.meshes[def.id] = { group, mainMesh };
    });
  }

  /** Cosmetic antenna wires (grey curved lines). */
  _buildWires() {
    const material = new THREE.LineBasicMaterial({ color: 0xcccccc, transparent: true, opacity: 0.5 });
    (this.modelDef.wires || []).forEach(([start, control, end]) => {
      const points = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(...start),
        new THREE.Vector3(...control),
        new THREE.Vector3(...end)
      ).getPoints(16);
      this.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
    });
  }

  /** Faint copper trace lines between physically connected components. */
  _buildTraces() {
    const material = new THREE.LineBasicMaterial({ color: 0x6b5436, transparent: true, opacity: 0.55 });
    this.modelDef.traces.forEach(([fromId, toId]) => {
      const from = this.modelDef.components.find((c) => c.id === fromId);
      const to = this.modelDef.components.find((c) => c.id === toId);
      if (!from || !to) return;
      const start = new THREE.Vector3(...from.pos);
      const end = new THREE.Vector3(...to.pos);
      const mid = start.clone().add(end).multiplyScalar(0.5);
      mid.y = Math.max(start.y, end.y) * 0.5 + 0.25;
      const points = new THREE.QuadraticBezierCurve3(start, mid, end).getPoints(24);
      this.root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
    });
  }

  /** Amber signal pulse (sphere + halo) shared across all scenarios. */
  _buildPulse() {
    this.pulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.24, 16, 16),
      new THREE.MeshBasicMaterial({ color: COLORS.amber })
    );
    const halo = new THREE.Mesh(
      new THREE.SphereGeometry(0.5, 16, 16),
      new THREE.MeshBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0.25 })
    );
    this.pulse.add(halo);
    this.pulse.visible = false;
    this.root.add(this.pulse);
  }

  /** Floating model-name title used above each machine in compare mode. */
  addTitleLabel() {
    const title = createLabelSprite(this.modelDef.label.toUpperCase(), 2.2 / this.root.scale.x);
    title.position.set(0, 6.2 / this.root.scale.x, -2);
    this.root.add(title);
  }

  // ——— per-frame updates (called by SceneManager) ———

  /** Spin every fan impeller by the current speed. */
  updateFans(speed) {
    this.fanBladeGroups.forEach((blades) => {
      blades.rotation.y += speed;
    });
  }

  /** Lerp components toward exploded or assembled target positions. */
  updateExplosion(exploded) {
    Object.values(this.meshes).forEach(({ group }) => {
      const base = group.userData.base;
      const isGhost = group.userData.ghost;
      const isChassis = group.userData.id === "chassis";

      let tx = base.x;
      let ty = base.y;
      let tz = base.z;
      if (exploded && !isChassis) {
        tx = base.x * 1.3;
        tz = base.z * 1.3;
        ty = isGhost ? base.y + 1.6 : base.y + 1.3 + Math.abs(base.x) * 0.06;
      }
      group.position.x += (tx - group.position.x) * 0.08;
      group.position.y += (ty - group.position.y) * 0.08;
      group.position.z += (tz - group.position.z) * 0.08;
    });
  }

  /** Fade out component highlight glows over time. */
  decayHighlights(dt) {
    Object.values(this.meshes).forEach(({ mainMesh }) => {
      const material = mainMesh?.material;
      if (material?.emissiveIntensity > 0) {
        material.emissiveIntensity = Math.max(0, material.emissiveIntensity - dt * 2.5);
      }
    });
  }

  /**
   * Position the pulse for one scenario step and highlight its endpoints.
   * @param {string} scenarioKey
   * @param {number} stepIndex
   * @param {number} within        0..1 progress within this step.
   * @param {boolean} exploded     Included in the curve cache key.
   * @param {number} elapsedTime   Clock time for pulse "breathing".
   */
  animateStep(scenarioKey, stepIndex, within, exploded, elapsedTime) {
    const steps = this.modelDef.scenarios[scenarioKey].steps;
    const step = steps[stepIndex];
    if (!step || !this.meshes[step.from] || !this.meshes[step.to]) return;

    const fromPos = this.meshes[step.from].group.position;
    const toPos = this.meshes[step.to].group.position;

    // Rebuild the travel curve only when the step (or explosion) changes.
    const cacheKey = `${this.modelKey}:${scenarioKey}:${stepIndex}${exploded ? ":x" : ""}`;
    if (cacheKey !== this._curveKey) {
      this._curveKey = cacheKey;
      let mid;
      if (step.from === step.to) {
        // Self-loop (e.g. "NAND write"): rise vertically and come back.
        mid = fromPos.clone().add(new THREE.Vector3(0, 2.2, 0));
      } else {
        mid = fromPos.clone().add(toPos).multiplyScalar(0.5);
        mid.y = Math.max(fromPos.y, toPos.y) + 1.7;
      }
      this._curveCache = new THREE.QuadraticBezierCurve3(fromPos.clone(), mid, toPos.clone());

      if (this._activeLine) {
        this.root.remove(this._activeLine);
        this._activeLine.geometry.dispose();
      }
      this._activeLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(this._curveCache.getPoints(32)),
        new THREE.LineBasicMaterial({ color: COLORS.amber, transparent: true, opacity: 0.85 })
      );
      this.root.add(this._activeLine);
    }

    const travel = Math.min(within / TRAVEL_FRACTION, 1);
    this.pulse.visible = true;
    this._curveCache.getPoint(easeInOut(travel), this.pulse.position);
    this.pulse.scale.setScalar(1 + 0.25 * Math.sin(elapsedTime * 8));

    const fromMaterial = this.meshes[step.from].mainMesh?.material;
    const toMaterial = this.meshes[step.to].mainMesh?.material;
    if (fromMaterial) fromMaterial.emissiveIntensity = 0.5 * (1 - travel) + 0.1;
    if (toMaterial) toMaterial.emissiveIntensity = 0.6 * travel + 0.1;
  }

  /** Hide the pulse and remove the active path line (idle / finished). */
  clearSignal() {
    this.pulse.visible = false;
    if (this._activeLine) {
      this.root.remove(this._activeLine);
      this._activeLine.geometry.dispose();
      this._activeLine = null;
      this._curveKey = "";
    }
  }

  /** Raycast helper: this instance's clickable object tree. */
  get raycastTargets() {
    return this.root.children;
  }
}
