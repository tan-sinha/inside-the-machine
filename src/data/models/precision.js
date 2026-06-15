/**
 * precision.js
 * Dell Precision 7560 — mobile workstation.
 * From teardown: dual fans, one long shared heat-pipe assembly over CPU + RTX,
 * DIMM B/D slots center (2 more under keyboard), M.2 SSD with thermal plate,
 * WWAN 3042 slot, thermal pads, 95 Wh battery.
 */

const precision = {
  label: "Precision 7560",
  subtitle: "Dell Precision 7560 · mobile workstation",
  camRadius: 23,
  fans: ["fanL", "fanR"],
  wires: [[[-0.3, 0.4, -0.5], [-2.5, 1.0, -3.5], [-6.4, 0.6, -4.8]]],

  components: [
    { id: "chassis", name: "Chassis", shape: "tray", pos: [0, 0, 0], size: [16, 0.16, 10.6], color: "#2c2f31", noLabel: true,
      blurb: "Workstation chassis: thicker, with big air channels and bays for extra storage and WWAN.", spec: "Built for sustained 100 W+" },
    { id: "motherboard", name: "Motherboard", shape: "box", pos: [0, 0.18, -2.5], size: [13, 0.14, 4.6], color: "#20323c",
      blurb: "A big dark workstation board — almost everything socketed and replaceable: RAM, storage, Wi-Fi, even WWAN.", spec: "Workstation power delivery" },
    { id: "fanL", name: "Cooling fan (left)", shape: "fan", pos: [-5.5, 0.48, -3.2], size: [1.1, 0.55], color: "#1d2123",
      blurb: "One of TWO blowers. Workstation CPU + pro GPU dump 100 W+ — one fan can't move enough air.", spec: "Dual-fan system" },
    { id: "fanR", name: "Cooling fan (right)", shape: "fan", pos: [5.5, 0.48, -3.2], size: [1.1, 0.55], color: "#1d2123",
      blurb: "The second blower; the EC balances both speeds independently.", spec: "Independent PWM" },
    { id: "heatpipe", name: "Heat pipe assembly", shape: "heatpipe", pos: [0, 0.56, -2.95], size: [9.6], color: "#5a4a40", rotY: 0, plates: [[-1.3, 1.1], [1.7, 1.2]],
      blurb: "A long copper assembly spanning BOTH fans, with cold plates over CPU and GPU — heat from either chip can travel to either fin stack.", spec: "Shared thermal headroom" },
    { id: "cpu", name: "CPU", shape: "box", pos: [-1.3, 0.44, -2.9], size: [1.5, 0.3, 1.5], color: "#5a6a70",
      blurb: "A 45 W Intel Xeon/Core H — triple the thermal headroom of an ultrabook chip. That's why two fans.", spec: "8 cores · 45 W sustained" },
    { id: "gpu", name: "GPU (NVIDIA RTX)", shape: "box", pos: [1.7, 0.44, -2.9], size: [1.7, 0.3, 1.7], color: "#3f4a56",
      blurb: "Discrete pro GPU (RTX A-series) with its own GDDR6 — for CAD, rendering, ML.", spec: "Up to RTX A5000" },
    { id: "ram", name: "RAM (DIMM B + D)", shape: "dimms", pos: [2.4, 0.36, -0.8], size: [2.7, 0.2, 2.4], color: "#15181a",
      blurb: "Two of FOUR SODIMM slots — two more hide under the keyboard. Maxes at 128 GB ECC.", spec: "4 slots · ≤128 GB ECC" },
    { id: "ssd", name: "M.2 SSD + thermal plate", shape: "ssdplate", pos: [-2.1, 0.36, -1.1], size: [2.5, 0.12, 1.0], color: "#9aa0a3",
      blurb: "Primary NVMe under a metal plate ('RELEASING SSD' label) — fast drives throttle without one. Up to THREE M.2 slots.", spec: "NVMe · up to 3 drives" },
    { id: "wifi", name: "Wi-Fi card", shape: "box", pos: [-0.3, 0.32, -0.5], size: [0.95, 0.1, 1.1], color: "#3a4a5a",
      blurb: "Socketed Wi-Fi 6 with antenna leads (the white wire) to the lid.", spec: "Wi-Fi 6 · replaceable" },
    { id: "wwan", name: "WWAN slot (4G/5G)", shape: "box", pos: [-6.6, 0.32, -1.0], size: [1.0, 0.1, 1.3], color: "#2e3a4a",
      blurb: "The 'WWAN 3042' slot for a cellular modem + SIM — internet anywhere, no hotspot. A workstation feature consumer laptops skip.", spec: "Optional 4G/5G + SIM" },
    { id: "pads", name: "Thermal pads", shape: "pads", pos: [0.5, 0.3, 0.3], size: [0.6, 0.08, 0.6], color: "#5bc8d8",
      blurb: "The cyan/pink squares: squishy silicone bridging gaps between warm chips and metal covers.", spec: "Color = thickness" },
    { id: "kbcon", name: "Keyboard connector (FFC)", shape: "ffc", pos: [0.9, 0.26, 0.9], size: [0.7, 0.04, 1.2], color: "#2f6fd1",
      blurb: "Flat cable linking the keyboard matrix to the EC.", spec: "Row/column matrix" },
    { id: "battery", name: "Battery · 95 Wh", shape: "battery", pos: [0.3, 0.44, 3.2], size: [11.8, 0.62, 3.4], color: "#17191b", batteryLabel: ["DELL", "95", "Wh", "Just under the 100 Wh airline limit"],
      blurb: "More than double the Inspiron's 42 Wh — it has to feed a 45 W CPU and a discrete GPU.", spec: "95 Wh · ~2.3× Inspiron" },
    { id: "speakerL", name: "Speakers (left)", shape: "speak2", pos: [-6.7, 0.3, 2.9], size: [1.2, 0.35, 2.6], color: "#3a3f36",
      blurb: "Speaker chambers along the front-left edge (the pale squares in the photo).", spec: "Front-firing" },
    { id: "speakerR", name: "Speakers (right)", shape: "box", pos: [6.7, 0.3, 2.9], size: [1.2, 0.35, 2.6], color: "#222527",
      blurb: "Matching chamber on the right edge.", spec: "Stereo" },
    { id: "hingeL", name: "Hinge", shape: "hinge", noLabel: true, pos: [-6.4, 0.4, -4.8], size: [1.9, 0.5, 0.7], color: "#7d8285",
      blurb: "Heavy steel hinges for a thicker lid.", spec: "Steel" },
    { id: "hingeR", name: "Hinge", shape: "hinge", noLabel: true, pos: [6.4, 0.4, -4.8], size: [1.9, 0.5, 0.7], color: "#7d8285",
      blurb: "Heavy steel hinges for a thicker lid.", spec: "Steel" },
    { id: "keyboard", name: "Keyboard (other side)", shape: "ghostdeck", pos: [0, 2.4, 0.5], size: [13, 0.2, 5.2], color: "#33424a", ghost: true,
      blurb: "On the flip side — and two more RAM slots hide underneath it.", spec: "Hides DIMM A + C" },
    { id: "display", name: "Display (in the lid)", shape: "ghostscreen", pos: [0, 4.2, -6.0], size: [13.5, 7.4, 0.2], color: "#22343a", ghost: true,
      blurb: "Often a color-calibrated 4K panel for CAD/content work.", spec: '15.6" up to 4K · ghost' },
  ],

  traces: [
    ["kbcon", "cpu"], ["cpu", "ram"], ["cpu", "ssd"], ["cpu", "gpu"], ["cpu", "wifi"], ["cpu", "wwan"],
    ["battery", "motherboard"], ["motherboard", "cpu"], ["gpu", "display"], ["keyboard", "kbcon"],
    ["cpu", "heatpipe"], ["heatpipe", "fanL"], ["heatpipe", "fanR"],
  ],

  scenarios: {
    keypress: { label: "Press a key", icon: "⌨", steps: [
      { from: "keyboard", to: "kbcon", title: "Matrix scan", text: "A key closes a circuit; the signal travels the FFC to the EC." },
      { from: "kbcon", to: "cpu", title: "Interrupt!", text: "Even a 45 W workstation CPU drops everything in microseconds for a keystroke." },
      { from: "cpu", to: "ram", title: "Driver → app", text: "The driver maps the scancode and routes it — maybe to your CAD package." },
      { from: "ram", to: "cpu", title: "App reacts", text: "The app updates its state in memory." },
      { from: "cpu", to: "gpu", title: "Redraw", text: "The frame goes to the discrete RTX — overkill for text, but it's the only display path." },
      { from: "gpu", to: "display", title: "Pixel time", text: "Over eDP to the (often 4K) panel. Same ~10–30 ms as any laptop." },
    ] },
    newtab: { label: "Open a new tab", icon: "🗗", steps: [
      { from: "keyboard", to: "cpu", title: "Ctrl+T", text: "Routed to the browser." },
      { from: "cpu", to: "ram", title: "New process", text: "With up to 128 GB across 4 DIMMs, this machine laughs at your 80 tabs." },
      { from: "cpu", to: "ssd", title: "Cache check", text: "Read from the NVMe under its thermal plate." },
      { from: "ssd", to: "ram", title: "Load to RAM", text: "Still ~1000× slower than memory, even fast NVMe." },
      { from: "cpu", to: "wifi", title: "Network", text: "Via Wi-Fi 6 — or, uniquely, the WWAN 5G modem on a train." },
      { from: "wifi", to: "ram", title: "Packets return", text: "Parsed into structures in memory." },
      { from: "cpu", to: "gpu", title: "Layout & paint", text: "The same RTX that renders 3D CAD handles your browser." },
      { from: "gpu", to: "display", title: "On screen", text: "Composited frame to the panel." },
    ] },
    savefile: { label: "Save a file", icon: "💾", steps: [
      { from: "cpu", to: "ram", title: "Serialize", text: "For CAD or video this can be gigabytes, not kilobytes." },
      { from: "ram", to: "cpu", title: "Write syscall", text: "Blocks and metadata prepared." },
      { from: "cpu", to: "ssd", title: "NVMe write", text: "Big sustained writes heat the drive — the metal plate stops mid-save throttling." },
      { from: "ssd", to: "ssd", title: "NAND write", text: "This chassis can RAID multiple M.2 drives for speed or safety." },
      { from: "ssd", to: "cpu", title: "Acknowledged", text: "Durable; unsaved-changes marker cleared." },
    ] },
    thermal: { label: "CPU + GPU heat up", icon: "🌡", steps: [
      { from: "battery", to: "cpu", title: "Render job", text: "CPU AND GPU light up together — over 100 W of combined heat." },
      { from: "cpu", to: "heatpipe", title: "Shared assembly", text: "Both dies dump into the same copper span; vapor can flow toward EITHER fin stack." },
      { from: "heatpipe", to: "fanL", title: "Left fan", text: "The left fan spins up…" },
      { from: "heatpipe", to: "fanR", title: "…and right fan", text: "…while the right handles the other end. Watch both spin." },
      { from: "fanR", to: "cpu", title: "Sustained power", text: "It can hold this for hours where a thin laptop throttles in minutes." },
    ] },
    boot: { label: "Power on", icon: "⏻", steps: [
      { from: "battery", to: "motherboard", title: "Power rails", text: "The 95 Wh pack feeds many more rails than a consumer board." },
      { from: "motherboard", to: "cpu", title: "CPU reset", text: "UEFI runs — plus ECC checks and vPro management features." },
      { from: "cpu", to: "ram", title: "Memory training", text: "All four DIMM slots trained — more sticks, longer boot." },
      { from: "cpu", to: "ssd", title: "Find the OS", text: "Can boot from any of 3 M.2 slots or RAID." },
      { from: "ssd", to: "ram", title: "Kernel loads", text: "The kernel copies into RAM and takes over." },
      { from: "gpu", to: "display", title: "Hello", text: "RTX drivers up; login screen lights the panel." },
    ] },
  },
};

export default precision;
