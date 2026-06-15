/**
 * textures.js
 * Canvas-generated textures: floating component labels (sprites)
 * and the printed top face of battery packs.
 */

import * as THREE from "three";
import { FONT_MONO } from "../constants/theme.js";

/**
 * Create a floating text label as a sprite (always faces the camera).
 * @param {string} text  Uppercase short label.
 * @param {number} scale Relative size multiplier.
 * @returns {THREE.Sprite}
 */
export function createLabelSprite(text, scale = 1) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext("2d");
  ctx.font = `600 38px ${FONT_MONO}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "rgba(233,226,212,0.92)";
  ctx.shadowColor = "rgba(0,0,0,0.85)";
  ctx.shadowBlur = 8;
  ctx.fillText(text, 256, 48);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false })
  );
  sprite.scale.set(3.2 * scale, 0.6 * scale, 1);
  return sprite;
}

/**
 * Create the printed-label texture for a battery's top face.
 * @param {[string,string,string,string]} parts [brand, number, unit, detailLine]
 * @returns {THREE.CanvasTexture}
 */
export function createBatteryTexture(parts) {
  const [brand, num, unit, detailLine] = parts || ["", "", "", ""];
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "rgba(220,224,226,0.85)";
  if (brand) {
    ctx.font = "700 92px Arial, sans-serif";
    ctx.fillText(brand, 60, 150);
  }
  ctx.font = "700 70px Arial, sans-serif";
  ctx.fillText(num, 60, 270);
  ctx.font = "600 40px Arial, sans-serif";
  ctx.fillText(unit, 60 + ctx.measureText(num).width + 60, 270);
  ctx.font = `500 26px ${FONT_MONO}`;
  ctx.fillStyle = "rgba(200,205,208,0.7)";
  ctx.fillText(detailLine, 60, 340);

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  return texture;
}
