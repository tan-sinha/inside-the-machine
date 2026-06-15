/**
 * ComponentFactory.js
 * Turns a component definition (from a model data module) into a
 * THREE.Group of meshes. Each `shape` key maps to one builder method.
 *
 * Every interactive mesh is tagged with `userData.id` so the raycaster
 * can resolve clicks back to a component id regardless of which child
 * mesh was hit.
 */

import * as THREE from "three";
import { COLORS } from "../constants/theme.js";
import { createLabelSprite, createBatteryTexture } from "./textures.js";

export class ComponentFactory {
  /**
   * Build the full group for one component.
   * @param {object} def Component definition from model data.
   * @returns {{ group: THREE.Group, mainMesh: THREE.Mesh, fanBlades: THREE.Group|null }}
   */
  static build(def) {
    const group = new THREE.Group();
    group.position.set(...def.pos);
    group.userData = {
      id: def.id,
      base: new THREE.Vector3(...def.pos),
      ghost: Boolean(def.ghost),
    };

    const builderName = `_build_${def.shape || "box"}`;
    const builder = ComponentFactory[builderName] || ComponentFactory._build_box;
    const { mainMesh, fanBlades = null } = builder(def, group);

    if (!def.noLabel) ComponentFactory._attachLabel(def, group);

    return { group, mainMesh, fanBlades };
  }

  // ——— shared material helper ———

  /** Standard material with a cyan emissive channel used for highlights. */
  static _standardMaterial(def, overrides = {}) {
    return new THREE.MeshStandardMaterial({
      color: def.color,
      roughness: 0.55,
      metalness: 0.3,
      emissive: new THREE.Color(COLORS.cyan),
      emissiveIntensity: 0,
      ...overrides,
    });
  }

  /** Tag a mesh so raycast hits resolve to the component id. */
  static _tag(mesh, id) {
    mesh.userData = { ...mesh.userData, id };
    return mesh;
  }

  static _attachLabel(def, group) {
    const short = def.name.split(" (")[0].split(" ·")[0].split(" +")[0].toUpperCase();
    const label = createLabelSprite(short);
    const height = (def.size && def.size[1]) || 0.5;
    label.position.set(0, (def.shape === "ghostscreen" ? def.size[1] / 2 : height / 2) + 0.5, 0);
    if (def.shape === "serpent") label.position.set(0, 1.3, -2.9);
    group.add(label);
  }

  // ——— shape builders (one per `shape` value) ———

  /** Plain box — the default for simple chips, cards, speakers, etc. */
  static _build_box(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.BoxGeometry(...def.size), ComponentFactory._standardMaterial(def)),
      def.id
    );
    group.add(mainMesh);
    return { mainMesh };
  }

  /** Chassis tray: base plate plus a raised rim on all four edges. */
  static _build_tray(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { roughness: 0.8, metalness: 0.2 })
      ),
      def.id
    );
    group.add(mainMesh);

    const rimMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(def.color).multiplyScalar(0.8),
      roughness: 0.8,
    });
    const addRim = (w, d, x, z) => {
      const rim = ComponentFactory._tag(new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, d), rimMaterial), def.id);
      rim.position.set(x, 0.25, z);
      group.add(rim);
    };
    addRim(def.size[0], 0.3, 0, -def.size[2] / 2 + 0.15);
    addRim(def.size[0], 0.3, 0, def.size[2] / 2 - 0.15);
    addRim(0.3, def.size[2], -def.size[0] / 2 + 0.15, 0);
    addRim(0.3, def.size[2], def.size[0] / 2 - 0.15, 0);
    return { mainMesh };
  }

  /** Blower fan: housing cylinder, spinnable impeller, hub, fin stack. */
  static _build_fan(def, group) {
    const [radius, height] = def.size;
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 32), ComponentFactory._standardMaterial(def)),
      def.id
    );
    group.add(mainMesh);

    // Impeller — returned separately so SceneManager can spin it.
    const fanBlades = new THREE.Group();
    const bladeMaterial = new THREE.MeshStandardMaterial({ color: 0x3b4347, roughness: 0.5 });
    for (let i = 0; i < 9; i += 1) {
      const blade = ComponentFactory._tag(
        new THREE.Mesh(new THREE.BoxGeometry(0.08, height * 0.6, radius * 0.8), bladeMaterial),
        def.id
      );
      const angle = (i / 9) * Math.PI * 2;
      blade.position.set(Math.sin(angle) * radius * 0.45, height * 0.15, Math.cos(angle) * radius * 0.45);
      blade.rotation.y = angle + 0.5;
      fanBlades.add(blade);
    }
    fanBlades.position.y = height * 0.4;
    group.add(fanBlades);

    const hub = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 0.3, radius * 0.3, height * 0.9, 20),
        new THREE.MeshStandardMaterial({ color: 0x14181a })
      ),
      def.id
    );
    hub.position.y = height * 0.2;
    group.add(hub);

    // Exhaust fin stack toward the hinge side (-z).
    const fins = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(2.0, 0.4, 0.4),
        new THREE.MeshStandardMaterial({ color: 0x9aa0a3, roughness: 0.35, metalness: 0.7 })
      ),
      def.id
    );
    fins.position.set(0.1, 0, -radius - 0.4);
    group.add(fins);

    return { mainMesh, fanBlades };
  }

  /** Straight heat pipe: copper cylinder + cold plates over the dies. */
  static _build_heatpipe(def, group) {
    const material = new THREE.MeshStandardMaterial({
      color: def.color,
      roughness: 0.35,
      metalness: 0.75,
      emissive: new THREE.Color(COLORS.amber),
      emissiveIntensity: 0,
    });
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, def.size[0], 14), material),
      def.id
    );
    mainMesh.rotation.z = Math.PI / 2;
    mainMesh.rotation.y = def.rotY || 0;
    group.add(mainMesh);

    (def.plates || []).forEach(([dx, plateSize]) => {
      const plate = ComponentFactory._tag(
        new THREE.Mesh(new THREE.BoxGeometry(plateSize * 1.3, 0.07, plateSize * 1.3), material.clone()),
        def.id
      );
      plate.position.set(dx, -0.1, 0);
      group.add(plate);
    });
    return { mainMesh };
  }

  /** ThinkPad-style serpentine pipes: two parallel S-curved tubes. */
  static _build_serpent(def, group) {
    const material = new THREE.MeshStandardMaterial({
      color: def.color,
      roughness: 0.4,
      metalness: 0.7,
      emissive: new THREE.Color(COLORS.amber),
      emissiveIntensity: 0,
    });
    const points = def.path.map((p) => new THREE.Vector3(...p));
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 64, 0.15, 10, false), material),
      def.id
    );
    group.add(mainMesh);

    const offsetPoints = def.path.map((p) => new THREE.Vector3(p[0], p[1], p[2] + 0.38));
    const secondPipe = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(offsetPoints), 64, 0.15, 10, false),
        material.clone()
      ),
      def.id
    );
    group.add(secondPipe);
    return { mainMesh };
  }

  /** SODIMM bay under a mylar cover with two sticks peeking out. */
  static _build_ram(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { roughness: 0.4, metalness: 0.05 })
      ),
      def.id
    );
    group.add(mainMesh);

    const stickMaterial = new THREE.MeshStandardMaterial({ color: 0x1f5a36, roughness: 0.6 });
    [-0.65, 0.65].forEach((dz) => {
      const stick = ComponentFactory._tag(
        new THREE.Mesh(new THREE.BoxGeometry(def.size[0] * 0.85, 0.1, 0.7), stickMaterial),
        def.id
      );
      stick.position.set(0, def.size[1] / 2 + 0.03, dz);
      group.add(stick);
    });
    return { mainMesh };
  }

  /** ThinkPad mylar RAM flap with white sticker + install-order label. */
  static _build_ramflap(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { roughness: 0.35, metalness: 0.05 })
      ),
      def.id
    );
    group.add(mainMesh);

    const sticker = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(def.size[0] * 0.55, 0.02, def.size[2] * 0.3),
        new THREE.MeshStandardMaterial({ color: 0xe8e8e4 })
      ),
      def.id
    );
    sticker.position.set(-0.2, def.size[1] / 2 + 0.01, -0.5);
    group.add(sticker);

    const orderLabel = createLabelSprite("ORDER 1·3·2·4", 0.55);
    orderLabel.position.set(0, def.size[1] / 2 + 0.32, 0.9);
    group.add(orderLabel);
    return { mainMesh };
  }

  /** Precision DIMM bay: two labeled slabs (DIMM D / DIMM B). */
  static _build_dimms(def, group) {
    // Invisible hit-area so clicks anywhere over the bay select it.
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(def.size[0], 0.06, def.size[2]),
        ComponentFactory._standardMaterial(def, { transparent: true, opacity: 0.0 })
      ),
      def.id
    );
    group.add(mainMesh);

    [-0.65, 0.65].forEach((dz, i) => {
      const slab = ComponentFactory._tag(
        new THREE.Mesh(
          new THREE.BoxGeometry(def.size[0], 0.22, 1.0),
          ComponentFactory._standardMaterial(def, { roughness: 0.4 })
        ),
        def.id
      );
      slab.position.set(0, 0.05, dz);
      group.add(slab);

      const label = createLabelSprite(i === 0 ? "DIMM D" : "DIMM B", 0.55);
      label.position.set(0, 0.35, dz);
      group.add(label);
    });
    return { mainMesh };
  }

  /** M.2 SSD hidden under a metal thermal plate with a white sticker. */
  static _build_ssdplate(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { color: 0x9aa0a3, roughness: 0.35, metalness: 0.75 })
      ),
      def.id
    );
    group.add(mainMesh);

    const sticker = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(def.size[0] * 0.6, 0.02, def.size[2] * 0.5),
        new THREE.MeshStandardMaterial({ color: 0xe8e8e4 })
      ),
      def.id
    );
    sticker.position.y = def.size[1] / 2 + 0.01;
    group.add(sticker);
    return { mainMesh };
  }

  /** Pair of thermal pads (cyan + pink) as in the Precision teardown. */
  static _build_pads(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { color: 0x5bc8d8, roughness: 0.9, metalness: 0 })
      ),
      def.id
    );
    group.add(mainMesh);

    const pinkPad = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(def.size[0] * 0.9, def.size[1], def.size[2] * 0.9),
        new THREE.MeshStandardMaterial({ color: 0xe8a0b4, roughness: 0.9 })
      ),
      def.id
    );
    pinkPad.position.set(0.3, 0, 1.1);
    group.add(pinkPad);
    return { mainMesh };
  }

  /** Pair of soldered packages (unified memory / NAND / LPDDR chips). */
  static _build_chips(def, group) {
    const gap = def.gap || 0.9;
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.BoxGeometry(...def.size), ComponentFactory._standardMaterial(def, { roughness: 0.35 })),
      def.id
    );
    mainMesh.position.z = -gap / 2;
    group.add(mainMesh);

    const secondChip = ComponentFactory._tag(
      new THREE.Mesh(new THREE.BoxGeometry(...def.size), ComponentFactory._standardMaterial(def, { roughness: 0.35 })),
      def.id
    );
    secondChip.position.z = gap / 2;
    group.add(secondChip);
    return { mainMesh };
  }

  /** 2.5" hard drive in a silver caddy with a white label. */
  static _build_hdd(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { color: 0xb9bcbe, roughness: 0.35, metalness: 0.75 })
      ),
      def.id
    );
    group.add(mainMesh);

    const label = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(def.size[0] * 0.7, 0.02, def.size[2] * 0.55),
        new THREE.MeshStandardMaterial({ color: 0xe8e8e4, roughness: 0.9 })
      ),
      def.id
    );
    label.position.y = def.size[1] / 2 + 0.01;
    group.add(label);
    return { mainMesh };
  }

  /** Metallic strip (MacBook antenna bar). */
  static _build_strip(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { metalness: 0.6, roughness: 0.4 })
      ),
      def.id
    );
    group.add(mainMesh);
    return { mainMesh };
  }

  /** CMOS coin cell. */
  static _build_coin(def, group) {
    const [radius, height] = def.size;
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, height, 24),
        ComponentFactory._standardMaterial(def, { metalness: 0.8, roughness: 0.3 })
      ),
      def.id
    );
    group.add(mainMesh);
    return { mainMesh };
  }

  /** Flat flexible cable (keyboard ribbon). */
  static _build_ffc(def, group) {
    return ComponentFactory._build_box(def, group);
  }

  /** Hinge bracket. */
  static _build_hinge(def, group) {
    return ComponentFactory._build_box(def, group);
  }

  /** Battery pack with a printed top-face texture. */
  static _build_battery(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { roughness: 0.5, metalness: 0.1 })
      ),
      def.id
    );
    group.add(mainMesh);

    const printedFace = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.PlaneGeometry(def.size[0] * 0.9, def.size[2] * 0.8),
        new THREE.MeshBasicMaterial({ map: createBatteryTexture(def.batteryLabel), transparent: true })
      ),
      def.id
    );
    printedFace.rotation.x = -Math.PI / 2;
    printedFace.position.y = def.size[1] / 2 + 0.012;
    group.add(printedFace);
    return { mainMesh };
  }

  /** Two stacked speaker cells (Precision left edge). */
  static _build_speak2(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(new THREE.BoxGeometry(def.size[0], def.size[1], 1.1), ComponentFactory._standardMaterial(def)),
      def.id
    );
    mainMesh.position.z = -0.75;
    group.add(mainMesh);

    const secondCell = ComponentFactory._tag(
      new THREE.Mesh(new THREE.BoxGeometry(def.size[0], def.size[1], 1.1), ComponentFactory._standardMaterial(def)),
      def.id
    );
    secondCell.position.z = 0.75;
    group.add(secondCell);
    return { mainMesh };
  }

  /** Translucent keyboard deck "ghost" (physically on the other face). */
  static _build_ghostdeck(def, group) {
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { transparent: true, opacity: 0.22 })
      ),
      def.id
    );
    group.add(mainMesh);

    const keycapMaterial = new THREE.MeshStandardMaterial({ color: 0x46585d, transparent: true, opacity: 0.3 });
    const keycapGeometry = new THREE.BoxGeometry(0.6, 0.1, 0.6);
    const columns = Math.floor(def.size[0] / 0.95);
    for (let row = 0; row < 4; row += 1) {
      for (let col = 0; col < columns; col += 1) {
        const keycap = ComponentFactory._tag(new THREE.Mesh(keycapGeometry, keycapMaterial), def.id);
        keycap.position.set(-(columns - 1) * 0.435 + col * 0.87, 0.16, -1.3 + row * 0.88);
        group.add(keycap);
      }
    }
    return { mainMesh };
  }

  /** Translucent display "ghost" leaning back behind the hinges. */
  static _build_ghostscreen(def, group) {
    group.rotation.x = -0.16;
    const mainMesh = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.BoxGeometry(...def.size),
        ComponentFactory._standardMaterial(def, { transparent: true, opacity: 0.22 })
      ),
      def.id
    );
    group.add(mainMesh);

    const screenFace = ComponentFactory._tag(
      new THREE.Mesh(
        new THREE.PlaneGeometry(def.size[0] - 0.8, def.size[1] - 0.8),
        new THREE.MeshStandardMaterial({
          color: 0x0e2a30,
          emissive: 0x16444c,
          emissiveIntensity: 0.4,
          transparent: true,
          opacity: 0.45,
        })
      ),
      def.id
    );
    screenFace.position.z = def.size[2] / 2 + 0.02;
    group.add(screenFace);
    return { mainMesh };
  }
}
