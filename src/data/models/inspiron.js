/**
 * inspiron.js
 * Dell Inspiron 15 5570 ("Starlord" board) — consumer all-rounder.
 * Layout recreated from a teardown photo: single fan + copper heat pipe,
 * green motherboard upper-right, 2x DDR4 SODIMM under mylar, M.2 SSD,
 * 2.5" HDD caddy, Wi-Fi M.2, I/O daughterboard, CMOS cell, 42 Wh battery.
 *
 * Coordinate convention (all models): x → right, z → front (battery edge),
 * hinges at -z. Units are arbitrary scene units (~1 ≈ 2 cm).
 */

const inspiron = {
  label: "Inspiron 15",
  subtitle: "Dell Inspiron 15 5570 · consumer",
  camRadius: 21,
  fans: ["fan"],
  // Cosmetic antenna wires: [start, control, end] points for a quadratic curve.
  wires: [
    [[-4.7, 0.5, -3.35], [-5.3, 0.9, -4.0], [-5.9, 0.6, -4.45]],
    [[-4.5, 0.5, -3.35], [-5.1, 0.9, -4.0], [-5.9, 0.6, -4.45]],
  ],

  components: [
    { id: "chassis", name: "Chassis (palmrest tray)", shape: "tray", pos: [0, 0, 0], size: [15, 0.16, 9.8], color: "#6a6f70", noLabel: true,
      blurb: "The structural tray everything mounts into — the underside of the palmrest/keyboard assembly.", spec: "Plastic + shielding foils" },
    { id: "motherboard", name: "Motherboard", shape: "box", pos: [1.9, 0.2, -2.5], size: [8.6, 0.14, 3.8], color: "#1f5a36",
      blurb: "Green PCB hosting CPU, GPU, RAM slots and chipset. Copper traces are the roads; PCIe, SATA, USB, I²C are the languages.", spec: '"Starlord" board · 6–8 copper layers' },
    { id: "fan", name: "Cooling fan", shape: "fan", pos: [-0.9, 0.45, -3.0], size: [1.15, 0.55], color: "#23282b",
      blurb: "A blower: pulls air from above, pushes it across the fin stack and out the back vent. Speed set by the EC from CPU/GPU temps.", spec: "0–~4500 RPM · PWM" },
    { id: "heatpipe", name: "Heat pipe + heatsink", shape: "heatpipe", pos: [1.45, 0.52, -2.5], size: [4.6], color: "#c8743a", rotY: -0.12, plates: [[-0.85, 1.0], [1.05, 0.85]],
      blurb: "Sealed copper tube with wick + fluid. CPU heat boils the fluid; vapor races to the fins, condenses, wicks back.", spec: "~100× solid copper" },
    { id: "cpu", name: "CPU", shape: "box", pos: [0.6, 0.42, -2.45], size: [1.35, 0.3, 1.35], color: "#5a6a70",
      blurb: "8th-gen Intel Core, 15 W class, soldered under the heat pipe. Billions of transistors juggling thousands of tasks per second.", spec: "~10⁹ instr/sec per core" },
    { id: "gpu", name: "GPU", shape: "box", pos: [2.5, 0.42, -2.45], size: [1.2, 0.28, 1.2], color: "#56616e",
      blurb: "Optional discrete AMD Radeon sharing the heat pipe. Thousands of small cores rasterize every frame.", spec: "Redraws the screen 60×/sec" },
    { id: "ram", name: "RAM (2× DDR4 SODIMM)", shape: "ram", pos: [5.15, 0.38, -2.35], size: [2.5, 0.26, 2.6], color: "#15181a",
      blurb: "Two SODIMM slots under black mylar. Every running app lives here — ~1000× faster than the SSD. User-upgradeable.", spec: "DDR4 · ~100 ns · ≤32 GB" },
    { id: "ssd", name: "M.2 SSD", shape: "box", pos: [-0.7, 0.32, -0.95], size: [2.2, 0.08, 0.75], color: "#2e4a3a",
      blurb: "M.2 gumstick in the SSD1 slot. NAND flash + its own controller. The OS boots from here.", spec: "M.2 2280 · read ~100 µs" },
    { id: "hdd", name: '2.5" Hard drive', shape: "hdd", pos: [-4.35, 0.4, 0.55], size: [2.9, 0.45, 3.9], color: "#b9bcbe",
      blurb: "Mechanical drive in a silver caddy — spinning platters, moving head. Huge capacity per rupee, ~100× slower to find data.", spec: "5400 RPM · seek ~10 ms" },
    { id: "wifi", name: "Wi-Fi M.2 card", shape: "box", pos: [-4.7, 0.42, -3.35], size: [0.95, 0.1, 1.15], color: "#3a4a5a",
      blurb: "Radio + modem on a tiny card; the grey antenna wires run into the lid.", spec: "Wireless-AC · replaceable" },
    { id: "ioboard", name: "I/O daughterboard", shape: "box", pos: [-5.85, 0.26, -2.4], size: [2.5, 0.12, 2.7], color: "#1f5a36",
      blurb: "Second small PCB carrying left-side ports, linked by ribbon — cheaper than one giant board.", spec: "USB · SD · audio" },
    { id: "cmos", name: "CMOS coin cell", shape: "coin", pos: [-6.15, 0.32, -0.45], size: [0.38, 0.14], color: "#9aa0a3",
      blurb: "A CR2032 keeping the clock and firmware settings alive when the laptop is fully dead.", spec: "3 V · lasts years" },
    { id: "kbcon", name: "Keyboard connector (FFC)", shape: "ffc", pos: [1.15, 0.26, -0.15], size: [0.7, 0.04, 1.3], color: "#2f6fd1",
      blurb: "The blue flat flexible cable — the keyboard matrix's only road to the embedded controller.", spec: "Row/column matrix" },
    { id: "battery", name: "Battery · 42 Wh", shape: "battery", pos: [1.55, 0.42, 2.55], size: [7.9, 0.6, 3.3], color: "#1b1d1f", batteryLabel: ["DELL", "42", "Wh", "Li-ion · WDX0R · 11.4 V"],
      blurb: "3 Li-ion cells in series plus a management chip tracking charge, temperature and health.", spec: "42 Wh · 3500 mAh" },
    { id: "speakerL", name: "Speaker (left)", shape: "box", pos: [-6.35, 0.32, 3.55], size: [1.3, 0.4, 1.5], color: "#222527",
      blurb: "Front-corner speakers firing through chambers molded into the chassis.", spec: "2× 2 W" },
    { id: "speakerR", name: "Speaker (right)", shape: "box", pos: [6.35, 0.32, 3.55], size: [1.3, 0.4, 1.5], color: "#222527",
      blurb: "Front-corner speakers firing through chambers molded into the chassis.", spec: "2× 2 W" },
    { id: "hingeL", name: "Hinge", shape: "hinge", noLabel: true, pos: [-5.9, 0.4, -4.45], size: [1.8, 0.5, 0.7], color: "#7d8285",
      blurb: "Steel hinge brackets; display cable and antennas route beside them into the lid.", spec: "Tens of thousands of cycles" },
    { id: "hingeR", name: "Hinge", shape: "hinge", noLabel: true, pos: [5.9, 0.4, -4.45], size: [1.8, 0.5, 0.7], color: "#7d8285",
      blurb: "Steel hinge brackets; display cable and antennas route beside them into the lid.", spec: "Tens of thousands of cycles" },
    { id: "keyboard", name: "Keyboard (other side)", shape: "ghostdeck", pos: [0, 2.3, 0.4], size: [12, 0.2, 5], color: "#33424a", ghost: true,
      blurb: "On the flip side of this assembly — a matrix scanned ~1000×/sec, reaching the board via the blue FFC.", spec: "Ghost — other face" },
    { id: "display", name: "Display (in the lid)", shape: "ghostscreen", pos: [0, 4.0, -5.6], size: [12.6, 6.8, 0.2], color: "#22343a", ghost: true,
      blurb: "Millions of pixels; frames arrive from the GPU over eDP through the hinge.", spec: '15.6" FHD · ghost' },
  ],

  // Faint copper "trace" lines drawn between physically connected parts.
  traces: [
    ["kbcon", "cpu"], ["cpu", "ram"], ["cpu", "ssd"], ["cpu", "gpu"], ["cpu", "wifi"],
    ["cpu", "hdd"], ["battery", "motherboard"], ["motherboard", "cpu"], ["ioboard", "motherboard"],
    ["cmos", "motherboard"], ["gpu", "display"], ["keyboard", "kbcon"], ["cpu", "heatpipe"], ["heatpipe", "fan"],
  ],

  scenarios: {
    keypress: { label: "Press a key", icon: "⌨", steps: [
      { from: "keyboard", to: "kbcon", title: "Matrix scan", text: "A key closes one row/column circuit; the signal leaves via the blue FFC ribbon." },
      { from: "kbcon", to: "cpu", title: "Interrupt!", text: "The EC sends a scancode and raises an interrupt — the CPU pauses within microseconds." },
      { from: "cpu", to: "ram", title: "Driver → app", text: "The keyboard driver in RAM maps the scancode to a character and routes it to the focused app." },
      { from: "ram", to: "cpu", title: "App reacts", text: "The app inserts the character into its text buffer in memory." },
      { from: "cpu", to: "gpu", title: "Redraw", text: "The compositor asks the GPU to rasterize the updated text." },
      { from: "gpu", to: "display", title: "Pixel time", text: "Frame over eDP through the hinge — pixels update ~10–30 ms after your finger moved." },
    ] },
    newtab: { label: "Open a new tab", icon: "🗗", steps: [
      { from: "keyboard", to: "cpu", title: "Ctrl+T", text: "The shortcut takes the FFC → interrupt path to the browser." },
      { from: "cpu", to: "ram", title: "New process", text: "A separate tab process gets memory — isolation, so one crash can't kill the rest." },
      { from: "cpu", to: "ssd", title: "Cache check", text: "Cached assets requested from the M.2 SSD." },
      { from: "ssd", to: "ram", title: "Load to RAM", text: "Assets copy in — the SSD is ~1000× slower than memory." },
      { from: "cpu", to: "wifi", title: "Network", text: "DNS + TLS + HTTPS encoded onto radio waves, out through lid antennas." },
      { from: "wifi", to: "ram", title: "Packets return", text: "Responses parse into HTML/CSS/JS structures in memory." },
      { from: "cpu", to: "gpu", title: "Layout & paint", text: "The GPU rasterizes and composites the page." },
      { from: "gpu", to: "display", title: "On screen", text: "Often under 100 ms end to end." },
    ] },
    savefile: { label: "Save a file", icon: "💾", steps: [
      { from: "cpu", to: "ram", title: "Serialize", text: "The app turns its in-memory document into bytes." },
      { from: "ram", to: "cpu", title: "Write syscall", text: "The file system picks blocks and prepares metadata." },
      { from: "cpu", to: "ssd", title: "To the SSD", text: "Data moves over the storage bus to the SSD controller." },
      { from: "ssd", to: "ssd", title: "NAND write", text: "Pages written to flash; wear spread across cells." },
      { from: "cpu", to: "hdd", title: "…or the HDD", text: "On the mechanical drive: the head swings, the platter rotates — ~100× slower." },
      { from: "ssd", to: "cpu", title: "Acknowledged", text: "Durable. Your work now survives power-off." },
    ] },
    thermal: { label: "CPU heats up", icon: "🌡", steps: [
      { from: "battery", to: "cpu", title: "Load spike", text: "Heavy work begins; the CPU draws more current and heats fast." },
      { from: "cpu", to: "heatpipe", title: "Heat moves", text: "Heat boils fluid in the copper pipe; vapor races to the cool end." },
      { from: "heatpipe", to: "fan", title: "Fins + airflow", text: "The fan blasts air across the fins and out the vent. Watch it spin up." },
      { from: "fan", to: "kbcon", title: "EC fan curve", text: "The EC reads temps and adjusts PWM; too hot and the CPU throttles itself." },
      { from: "kbcon", to: "cpu", title: "Equilibrium", text: "Dust in those fins is why old laptops get slow and loud." },
    ] },
    boot: { label: "Power on", icon: "⏻", steps: [
      { from: "battery", to: "motherboard", title: "Power rails", text: "Regulators wake each rail in strict sequence." },
      { from: "cmos", to: "motherboard", title: "RTC remembers", text: "The coin cell kept clock + settings alive while dead." },
      { from: "motherboard", to: "cpu", title: "CPU reset", text: "First instructions run from UEFI firmware on a flash chip." },
      { from: "cpu", to: "ram", title: "Memory training", text: "Firmware initializes and tests both SODIMMs." },
      { from: "cpu", to: "ssd", title: "Find the OS", text: "Bootloader located on the EFI partition." },
      { from: "ssd", to: "ram", title: "Kernel loads", text: "The OS kernel copies into RAM and takes over." },
      { from: "gpu", to: "display", title: "Hello", text: "Login screen lights up." },
    ] },
  },
};

export default inspiron;
