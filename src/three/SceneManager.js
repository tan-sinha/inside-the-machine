/**
 * SceneManager.js
 * Owns everything Three.js: renderer, scene, lights, camera + custom
 * orbit controls, raycast picking, the animation loop, and the set of
 * ModelInstances currently on stage (one in single mode, two in compare).
 *
 * React talks to it through a small imperative API (startScenario, seek,
 * setExploded, ...) and receives events back through constructor callbacks
 * — keeping the render loop completely outside React's re-render cycle.
 */

import * as THREE from "three";
import { COLORS, FAN_SPEED } from "../constants/theme.js";
import { MODELS } from "../data/models/index.js";
import { ModelInstance } from "./ModelInstance.js";
import { PlaybackEngine } from "./PlaybackEngine.js";

/** Camera placement for compare mode (two scaled-down machines). */
const COMPARE = { scale: 0.62, offsetX: 5.9, camRadius: 27 };

export class SceneManager {
  /**
   * @param {HTMLElement} mount  Container div for the WebGL canvas.
   * @param {object} callbacks
   * @param {(sel: {model: string, id: string}|null) => void} callbacks.onSelect
   * @param {(indices: number[]) => void} callbacks.onStepIndices
   * @param {(progress: number) => void} callbacks.onProgress
   * @param {(playing: boolean) => void} callbacks.onPlayStateChange
   */
  constructor(mount, callbacks) {
    this.mount = mount;
    this.callbacks = callbacks;

    /** @type {ModelInstance[]} */
    this.instances = [];
    this.playback = new PlaybackEngine();
    this.exploded = false;

    this._fanSpeed = FAN_SPEED.idle;
    this._lastStepIndices = [-1, -1];
    this._disposed = false;

    this._initRenderer();
    this._initSceneDressing();
    this._initCamera();
    this._initInput();
    this._startLoop();
  }

  // ——— public API (called from React) ———

  /**
   * Replace the machines on stage.
   * @param {string[]} modelKeys One key (single) or two (compare).
   */
  loadModels(modelKeys) {
    this.instances.forEach((instance) => this.scene.remove(instance.root));
    this.instances = [];
    this.playback.reset();
    this._lastStepIndices = [-1, -1];

    const compareOn = modelKeys.length > 1;
    modelKeys.forEach((key, i) => {
      const placement = compareOn
        ? { offsetX: i === 0 ? -COMPARE.offsetX : COMPARE.offsetX, scale: COMPARE.scale }
        : { offsetX: 0, scale: 1 };
      const instance = new ModelInstance(this.scene, MODELS[key], key, placement);
      if (compareOn) instance.addTitleLabel();
      this.instances.push(instance);
    });

    this._cameraRadius = compareOn ? COMPARE.camRadius : MODELS[modelKeys[0]].camRadius;
    this._applyCamera();
  }

  /** Start a scenario on all current instances, synced. */
  startScenario(scenarioKey) {
    const stepCounts = this.instances.map(
      (instance) => instance.modelDef.scenarios[scenarioKey].steps.length
    );
    this.playback.start(scenarioKey, stepCounts);
    this.callbacks.onPlayStateChange(true);
  }

  stopScenario() {
    this.playback.reset();
    this.instances.forEach((instance) => instance.clearSignal());
    this.callbacks.onPlayStateChange(false);
  }

  togglePause() {
    const playing = this.playback.togglePause();
    this.callbacks.onPlayStateChange(playing);
  }

  /** Scrub to a fraction of the synced timeline. */
  seek(fraction) {
    this.playback.seek(fraction);
    this.callbacks.onPlayStateChange(true);
  }

  setExploded(exploded) {
    this.exploded = exploded;
  }

  /** Tear down WebGL resources and event listeners. */
  dispose() {
    this._disposed = true;
    cancelAnimationFrame(this._rafId);
    this._removeInput();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.mount) {
      this.mount.removeChild(this.renderer.domElement);
    }
  }

  // ——— setup ———

  _initRenderer() {
    const { clientWidth: w, clientHeight: h } = this.mount;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(COLORS.background);
    this.scene.fog = new THREE.Fog(COLORS.background, 50, 110);

    this.camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 250);
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.mount.appendChild(this.renderer.domElement);
  }

  _initSceneDressing() {
    this.scene.add(new THREE.AmbientLight(0xaab6ba, 0.6));

    const keyLight = new THREE.DirectionalLight(0xfff2dd, 0.95);
    keyLight.position.set(6, 16, 8);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6fe0d0, 0.3);
    rimLight.position.set(-10, 6, -8);
    this.scene.add(rimLight);

    const grid = new THREE.GridHelper(90, 45, 0x1d3236, 0x13222a);
    grid.position.y = -0.6;
    this.scene.add(grid);
  }

  _initCamera() {
    this._cameraTarget = new THREE.Vector3(0, 0.8, -0.3);
    this._cameraTheta = 0.0; // azimuth
    this._cameraPhi = 0.55; // polar (near top-down, like the photos)
    this._cameraRadius = 21;
    this._applyCamera();
  }

  _applyCamera() {
    const t = this._cameraTarget;
    this.camera.position.set(
      t.x + this._cameraRadius * Math.sin(this._cameraPhi) * Math.sin(this._cameraTheta),
      t.y + this._cameraRadius * Math.cos(this._cameraPhi),
      t.z + this._cameraRadius * Math.sin(this._cameraPhi) * Math.cos(this._cameraTheta)
    );
    this.camera.lookAt(t);
  }

  // ——— input: custom orbit (drag), zoom (wheel), pick (click) ———

  _initInput() {
    const el = this.renderer.domElement;
    this._dragging = false;
    this._pointer = { x: 0, y: 0, moved: 0 };
    this._raycaster = new THREE.Raycaster();
    this._mouseNdc = new THREE.Vector2();

    this._onDown = (e) => {
      this._dragging = true;
      this._pointer.moved = 0;
      this._pointer.x = e.clientX ?? e.touches?.[0]?.clientX;
      this._pointer.y = e.clientY ?? e.touches?.[0]?.clientY;
    };
    this._onMove = (e) => {
      if (!this._dragging) return;
      const x = e.clientX ?? e.touches?.[0]?.clientX;
      const y = e.clientY ?? e.touches?.[0]?.clientY;
      const dx = x - this._pointer.x;
      const dy = y - this._pointer.y;
      this._pointer.x = x;
      this._pointer.y = y;
      this._pointer.moved += Math.abs(dx) + Math.abs(dy);
      this._cameraTheta -= dx * 0.005;
      this._cameraPhi = Math.min(1.45, Math.max(0.18, this._cameraPhi - dy * 0.005));
      this._applyCamera();
    };
    this._onUp = () => {
      this._dragging = false;
    };
    this._onWheel = (e) => {
      e.preventDefault();
      this._cameraRadius = Math.min(55, Math.max(9, this._cameraRadius + e.deltaY * 0.02));
      this._applyCamera();
    };
    this._onClick = (e) => {
      // Ignore clicks at the end of a drag.
      if (this._pointer.moved > 6) return;
      const rect = el.getBoundingClientRect();
      this._mouseNdc.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      this._raycaster.setFromCamera(this._mouseNdc, this.camera);
      for (const instance of this.instances) {
        const hits = this._raycaster.intersectObjects(instance.raycastTargets, true);
        const hit = hits.find((h) => h.object.userData?.id);
        if (hit) {
          this.callbacks.onSelect({ model: instance.modelKey, id: hit.object.userData.id });
          return;
        }
      }
      this.callbacks.onSelect(null);
    };
    this._onResize = () => {
      const { clientWidth: w, clientHeight: h } = this.mount;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h);
    };

    el.addEventListener("mousedown", this._onDown);
    el.addEventListener("mousemove", this._onMove);
    window.addEventListener("mouseup", this._onUp);
    el.addEventListener("touchstart", this._onDown, { passive: true });
    el.addEventListener("touchmove", this._onMove, { passive: true });
    el.addEventListener("touchend", this._onUp);
    el.addEventListener("wheel", this._onWheel, { passive: false });
    el.addEventListener("click", this._onClick);
    window.addEventListener("resize", this._onResize);
  }

  _removeInput() {
    const el = this.renderer.domElement;
    el.removeEventListener("mousedown", this._onDown);
    el.removeEventListener("mousemove", this._onMove);
    window.removeEventListener("mouseup", this._onUp);
    el.removeEventListener("touchstart", this._onDown);
    el.removeEventListener("touchmove", this._onMove);
    el.removeEventListener("touchend", this._onUp);
    el.removeEventListener("wheel", this._onWheel);
    el.removeEventListener("click", this._onClick);
    window.removeEventListener("resize", this._onResize);
  }

  // ——— the animation loop ———

  _startLoop() {
    this._clock = new THREE.Clock();
    const tick = () => {
      if (this._disposed) return;
      this._rafId = requestAnimationFrame(tick);
      const dt = Math.min(this._clock.getDelta(), 0.05);
      this._update(dt);
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  _update(dt) {
    const { playback } = this;
    const justFinished = playback.advance(dt);
    if (justFinished) this.callbacks.onPlayStateChange(false);
    this.callbacks.onProgress(playback.progress);

    // Fans spin up during thermal scenarios, idle otherwise.
    const thermalActive =
      playback.playing && playback.scenarioKey === "thermal" && playback.progress > 0.2;
    const targetSpeed = thermalActive ? FAN_SPEED.thermal : FAN_SPEED.idle;
    this._fanSpeed += (targetSpeed - this._fanSpeed) * dt * 1.5;

    const newIndices = [...this._lastStepIndices];

    this.instances.forEach((instance, i) => {
      instance.updateFans(this._fanSpeed);
      instance.updateExplosion(this.exploded);
      instance.decayHighlights(dt);

      if (playback.scenarioKey && (playback.playing || playback.elapsed > 0)) {
        const { index, within } = playback.stepStateFor(i);
        newIndices[i] = index;
        instance.animateStep(
          playback.scenarioKey,
          index,
          within,
          this.exploded,
          this._clock.elapsedTime
        );
        if (!playback.playing && playback.finished) instance.clearSignal();
      } else {
        instance.clearSignal();
      }
    });

    // Notify React only when a displayed step index actually changes.
    if (
      newIndices[0] !== this._lastStepIndices[0] ||
      newIndices[1] !== this._lastStepIndices[1]
    ) {
      this._lastStepIndices = newIndices;
      this.callbacks.onStepIndices([...newIndices]);
    }
  }
}
