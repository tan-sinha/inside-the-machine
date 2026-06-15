/**
 * specTable.js
 * Row data for the spec comparison overlay. Column order must match
 * MODEL_KEYS in data/models/index.js:
 * [inspiron, precision, thinkpad, macbook, chromebook]
 */

export const SPEC_ROWS = [
  ["Class", "Consumer all-rounder", "Mobile workstation", "Premium performance", "Integrated thin-and-light", "Cloud-first convertible"],
  ["CPU", "15 W Intel U", "45 W Xeon / Core H", "45 W Core H", "Apple M1/M2 SoC (~20 W)", "15 W Intel U"],
  ["GPU", "Optional AMD discrete", "NVIDIA RTX A-series", "NVIDIA RTX discrete", "GPU cores on-die", "Intel integrated"],
  ["RAM", "2 SODIMM · ≤32 GB", "4 SODIMM · ≤128 GB ECC", "2 SODIMM · ≤64 GB", "On-package · 8–24 GB fixed", "Soldered · 4–8 GB fixed"],
  ["Storage", 'M.2 SSD + 2.5" HDD', "Up to 3× M.2 NVMe", "2× M.2 (RAID capable)", "Soldered NAND, ctrl in SoC", "Soldered 64–128 GB"],
  ["Cooling", "1 fan · 1 pipe", "2 fans · shared assembly", "2 fans · serpentine pipes", "1 small fan · near-silent", "1 small fan"],
  ["Battery", "42 Wh", "95 Wh", "99.9 Wh — airline max", "58 Wh — longest runtime", "~60 Wh — biggest part inside"],
  ["Signature", "HDD + SSD combo", "WWAN slot · ECC · modular", "TrackPoint · dual SSD · mylar", "Unified memory SoC", "360° hinge · Verified Boot"],
];

export const SPEC_FOOTNOTE =
  "The pattern: as integration goes up, upgradeability goes down and efficiency goes up. " +
  "As modularity goes up, weight, capacity ceilings and sustained power go up. " +
  "Every laptop is a position on this trade-off curve.";
