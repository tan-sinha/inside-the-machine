/**
 * macbook.js
 * Apple MacBook Pro 13" (M1/M2) — fully integrated thin-and-light.
 * From teardown: tiny near-identical M1/M2 logic boards, single small fan,
 * SoC with unified memory ON the package, soldered NAND (controller in SoC),
 * antenna bar in the hinge cutout, edge speaker slivers.
 */

const macbook = {
  label: "MacBook M1/M2",
  subtitle: 'MacBook Pro 13" · Apple Silicon',
  camRadius: 19,
  fans: ["fan"],
  wires: [],

  components: [
    { id: "chassis", name: "Unibody chassis", shape: "tray", pos: [0, 0, 0], size: [13.6, 0.16, 8.8], color: "#8a8d90", noLabel: true,
      blurb: "CNC-milled from one aluminum block — the chassis IS the structure, and a giant passive heatsink.", spec: "Milled aluminum · heat spreader" },
    { id: "logicboard", name: "Logic board", shape: "box", pos: [0.9, 0.2, -2.0], size: [8.6, 0.12, 3.4], color: "#141618",
      blurb: "Look how SMALL it is vs the Dells and ThinkPad — and M1 vs M2 boards are nearly identical. Integration shrank a whole motherboard into this.", spec: "Everything soldered" },
    { id: "soc", name: "Apple M1/M2 SoC", shape: "box", pos: [0.0, 0.42, -1.9], size: [1.6, 0.28, 1.6], color: "#2a2e33",
      blurb: "CPU cores, GPU cores, Neural Engine, media encoders, storage controller, even the EC — ALL on one die. Five chips' worth of Dell board in one piece of silicon.", spec: "CPU+GPU+NPU+SSD ctrl+EC on one die" },
    { id: "ram", name: "Unified memory (on-package)", shape: "chips", pos: [1.55, 0.42, -1.9], size: [0.7, 0.22, 0.75], gap: 0.9, color: "#1c2125",
      blurb: "RAM packages ON the SoC package, millimeters from the cores. Shorter wires = faster + lower power — but the amount you buy is forever.", spec: "LPDDR on-package · not upgradeable" },
    { id: "ssd", name: "NAND flash (soldered)", shape: "chips", pos: [3.7, 0.38, -2.1], size: [0.8, 0.18, 0.9], gap: 1.0, color: "#23282c",
      blurb: "Raw NAND soldered to the board — no M.2 drive. The SSD controller lives inside the SoC, encrypting everything in hardware.", spec: "Controller in SoC · not replaceable" },
    { id: "fan", name: "Cooling fan", shape: "fan", pos: [-4.0, 0.45, -1.7], size: [1.05, 0.5], color: "#1a1d1f",
      blurb: "A single small blower that rarely spins audibly — the SoC sips ~15–20 W where workstations burn 100 W+. The Air drops the fan entirely.", spec: "Often near-silent" },
    { id: "heatpipe", name: "Heat pipe", shape: "heatpipe", pos: [-1.9, 0.52, -1.85], size: [3.6], color: "#3d3a36", rotY: 0.08, plates: [[1.2, 1.0]],
      blurb: "Short, because there's only one warm chip in the whole machine.", spec: "Single cold plate" },
    { id: "wifi", name: "Antenna bar (Wi-Fi/BT)", shape: "strip", pos: [0, 0.32, -4.05], size: [9.5, 0.22, 0.5], color: "#6e7174",
      blurb: "The hinge bar houses the antennas — aluminum blocks radio, so this slot is the signal's window out. The radio chip is on the board.", spec: "Wi-Fi 6 · hinge cutout" },
    { id: "tbL", name: "Thunderbolt ports", shape: "box", pos: [-5.6, 0.3, -3.5], size: [0.7, 0.25, 1.3], color: "#4a4e52",
      blurb: "Two Thunderbolt/USB4 ports — data, DisplayPort and charging on one connector, driven by the SoC.", spec: "40 Gb/s each" },
    { id: "kbcon", name: "Keyboard/trackpad flex", shape: "ffc", pos: [0.3, 0.26, -0.1], size: [0.7, 0.04, 1.1], color: "#3a3d40",
      blurb: "Flex cables from keyboard and trackpad — the 'EC' that reads them moved inside the SoC too.", spec: "EC lives in the SoC" },
    { id: "battery", name: "Battery · 58 Wh", shape: "battery", pos: [0, 0.4, 2.3], size: [10.5, 0.55, 3.4], color: "#1b1d1f", batteryLabel: ["", "58", "Wh", "Smaller than the PCs' — lasts longer anyway"],
      blurb: "Smaller than the Precision's 95 Wh or ThinkPad's 99.9 — yet it lasts longest, because the SoC draws a fraction of the power. Efficiency beats capacity.", spec: "~17–20 hr runtime" },
    { id: "speakerL", name: "Speaker (left)", shape: "box", pos: [-5.9, 0.3, 0.2], size: [0.55, 0.35, 3.4], color: "#222527",
      blurb: "Tall units in the edge slivers — force-cancelling woofers reduce chassis vibration.", spec: "Force-cancelling" },
    { id: "speakerR", name: "Speaker (right)", shape: "box", pos: [5.9, 0.3, 0.2], size: [0.55, 0.35, 3.4], color: "#222527",
      blurb: "Tall units in the edge slivers — force-cancelling woofers reduce chassis vibration.", spec: "Force-cancelling" },
    { id: "hingeL", name: "Hinge", shape: "hinge", noLabel: true, pos: [-4.8, 0.38, -4.15], size: [1.6, 0.45, 0.55], color: "#7d8285",
      blurb: "Display flex cables route through here.", spec: "Flex through hinge" },
    { id: "hingeR", name: "Hinge", shape: "hinge", noLabel: true, pos: [4.8, 0.38, -4.15], size: [1.6, 0.45, 0.55], color: "#7d8285",
      blurb: "Display flex cables route through here.", spec: "Flex through hinge" },
    { id: "keyboard", name: "Keyboard (other side)", shape: "ghostdeck", pos: [0, 2.2, 0.3], size: [11, 0.2, 4.4], color: "#33424a", ghost: true,
      blurb: "On the flip side of the top case; its matrix is read by controller logic inside the SoC.", spec: "Ghost — other face" },
    { id: "display", name: "Display (in the lid)", shape: "ghostscreen", pos: [0, 3.8, -5.2], size: [11.8, 6.4, 0.2], color: "#22343a", ghost: true,
      blurb: "The Retina panel; frames come from GPU cores inside the SoC.", spec: '13.3" Retina · ghost' },
  ],

  traces: [
    ["kbcon", "soc"], ["soc", "ram"], ["soc", "ssd"], ["soc", "wifi"], ["battery", "logicboard"],
    ["logicboard", "soc"], ["soc", "display"], ["keyboard", "kbcon"], ["soc", "heatpipe"],
    ["heatpipe", "fan"], ["tbL", "soc"],
  ],

  scenarios: {
    keypress: { label: "Press a key", icon: "⌨", steps: [
      { from: "keyboard", to: "kbcon", title: "Matrix scan", text: "A key closes a circuit; the signal travels the flex toward the board." },
      { from: "kbcon", to: "soc", title: "Straight to the SoC", text: "No separate EC chip — always-on controller cores INSIDE the SoC read the matrix and raise the interrupt." },
      { from: "soc", to: "ram", title: "Millimeter trip", text: "Driver and app live in unified memory ON the SoC package. The Dells cross centimeters of board; this hop is millimeters." },
      { from: "ram", to: "soc", title: "App reacts", text: "Character into the buffer." },
      { from: "soc", to: "soc", title: "GPU on the same die", text: "No trip to a GPU chip — GPU cores share the silicon AND the memory. Zero-copy: the frame data never moves." },
      { from: "soc", to: "display", title: "Pixel time", text: "The SoC's display engine ships the frame to the Retina panel." },
    ] },
    newtab: { label: "Open a new tab", icon: "🗗", steps: [
      { from: "keyboard", to: "soc", title: "Cmd+T", text: "Via the SoC's built-in controller to the browser." },
      { from: "soc", to: "ram", title: "New process", text: "Unified memory allocated — the same pool the GPU draws from." },
      { from: "soc", to: "ssd", title: "Cache check", text: "The on-die storage controller reads soldered NAND directly — one less chip to cross." },
      { from: "ssd", to: "ram", title: "Load to RAM", text: "Decrypted on the fly by the hardware encryption engine." },
      { from: "soc", to: "wifi", title: "Out the window", text: "To the radio, then out the antenna bar — the one gap in the aluminum where radio escapes." },
      { from: "wifi", to: "ram", title: "Packets return", text: "Parsed into structures in memory." },
      { from: "soc", to: "soc", title: "Render on-die", text: "CPU and GPU cores hand work to each other on the same chip, no copies." },
      { from: "soc", to: "display", title: "On screen", text: "Frame to the Retina panel." },
    ] },
    savefile: { label: "Save a file", icon: "💾", steps: [
      { from: "soc", to: "ram", title: "Serialize", text: "Cmd+S — the document becomes bytes in unified memory." },
      { from: "ram", to: "soc", title: "Write syscall", text: "APFS prepares blocks; hardware encryption is automatic and free." },
      { from: "soc", to: "ssd", title: "Controller on-die", text: "'Sending to the drive' means writing raw NAND a few centimeters away." },
      { from: "ssd", to: "ssd", title: "NAND write", text: "Pages written, wear leveled. Trade-off: never replaceable or upgradeable." },
      { from: "ssd", to: "soc", title: "Acknowledged", text: "Durable and encrypted at rest." },
    ] },
    thermal: { label: "SoC under load", icon: "🌡", steps: [
      { from: "battery", to: "soc", title: "Load spike", text: "A video export starts — the SoC peaks around 20 W, not 100 W+." },
      { from: "soc", to: "heatpipe", title: "Short trip", text: "Heat crosses a short pipe — only one warm chip in the machine." },
      { from: "heatpipe", to: "fan", title: "Barely a whoosh", text: "The fan spins up, often near-silent; the unibody soaks heat passively." },
      { from: "fan", to: "soc", title: "Why so cool?", text: "Performance-per-watt — also why the Air has no fan and battery life ~doubles." },
    ] },
    boot: { label: "Power on", icon: "⏻", steps: [
      { from: "battery", to: "logicboard", title: "Power rails", text: "Fewer rails — fewer chips." },
      { from: "logicboard", to: "soc", title: "Secure boot", text: "The Secure Enclave verifies the boot ROM → bootloader → OS, each stage checking the next." },
      { from: "soc", to: "ram", title: "Memory up", text: "On-package memory with fixed known timing — no training unknown DIMMs." },
      { from: "soc", to: "ssd", title: "Find the OS", text: "The on-die controller loads the verified bootloader from NAND." },
      { from: "ssd", to: "ram", title: "Kernel loads", text: "macOS kernel into unified memory." },
      { from: "soc", to: "display", title: "Hello", text: "Retina lights up seconds after the lid opens." },
    ] },
  },
};

export default macbook;
