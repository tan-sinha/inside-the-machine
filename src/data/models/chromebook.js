/**
 * chromebook.js
 * HP Chromebook x360 14c — cloud-first convertible.
 * From teardown: small blue board in the upper-left under black foil,
 * soldered RAM + storage, single small fan, a battery that dominates
 * the chassis, edge speaker strips, and 360° convertible hinges.
 */

const chromebook = {
  label: "Chromebook x360",
  subtitle: "HP Chromebook x360 14c · cloud-first convertible",
  camRadius: 20,
  fans: ["fan"],
  wires: [[[-1.2, 0.4, -1.2], [2.5, 1.0, -3.2], [5.4, 0.6, -3.8]]],

  components: [
    { id: "chassis", name: "Chassis", shape: "tray", pos: [0, 0, 0], size: [14, 0.16, 8.6], color: "#3a3f44", noLabel: true,
      blurb: "A slim convertible chassis. Notice the proportions inside: tiny board, giant battery — when the computer does less locally, the space goes to power.", spec: "Aluminum lid · convertible body" },
    { id: "motherboard", name: "Motherboard", shape: "box", pos: [-3.2, 0.2, -2.2], size: [6, 0.12, 3.6], color: "#2b4a6b",
      blurb: "A small blue PCB squeezed into the upper-left corner, partly under black insulating foil. Compare its size to the ThinkPad's — ChromeOS simply needs less hardware.", spec: "Compact single board" },
    { id: "foil", name: "Insulating foil", shape: "box", pos: [-1.6, 0.32, -2.6], size: [3.8, 0.05, 1.8], color: "#1c1e20", noLabel: true,
      blurb: "Black mylar tape shielding components and preventing shorts against the keyboard above — the dark patches covering the board in the photo.", spec: "Mylar shielding" },
    { id: "cpu", name: "CPU (Intel U-series)", shape: "box", pos: [-3.0, 0.42, -2.0], size: [1.3, 0.26, 1.3], color: "#5a6a70",
      blurb: "A 15 W Intel Core i3/i5 — modest, but ChromeOS is light: the heavy lifting mostly happens in Google's data centers.", spec: "15 W · Core i3/i5 U" },
    { id: "ram", name: "RAM (soldered)", shape: "chips", pos: [-1.9, 0.4, -2.25], size: [0.65, 0.18, 0.7], gap: 0.8, color: "#1c2125",
      blurb: "LPDDR4X chips soldered next to the CPU — 4 or 8 GB, fixed forever. Enough, because Chrome tabs are most of what runs locally.", spec: "4–8 GB soldered · not upgradeable" },
    { id: "ssd", name: "Storage (soldered)", shape: "chips", pos: [-4.6, 0.38, -1.3], size: [0.75, 0.16, 0.85], gap: 0.9, color: "#23282c",
      blurb: "A small eMMC or NVMe chip soldered on — often just 64–128 GB, because your real storage is Google Drive. Local disk is mostly a cache of the cloud.", spec: "64–128 GB · the cloud is the real disk" },
    { id: "fan", name: "Cooling fan", shape: "fan", pos: [2.6, 0.45, -2.6], size: [0.95, 0.48], color: "#1d2124",
      blurb: "A single small blower (upper-right in the photo) — a 15 W chip running a light OS barely needs it.", spec: "Small · rarely audible" },
    { id: "heatpipe", name: "Heat pipe", shape: "heatpipe", pos: [-0.2, 0.5, -2.35], size: [4.4], color: "#4a4640", rotY: 0.06, plates: [[-2.0, 0.95]],
      blurb: "A slim pipe (under black tape in the photo) from the CPU to the fan.", spec: "Single slim pipe" },
    { id: "wifi", name: "Wi-Fi (on board)", shape: "box", pos: [-1.2, 0.32, -1.2], size: [0.8, 0.08, 0.9], color: "#3a4a5a",
      blurb: "The radio is on the motherboard; the red antenna wire in the photo runs to the lid. For a Chromebook this is arguably the most important chip — no network, far less computer.", spec: "Wi-Fi 6 · the lifeline" },
    { id: "kbcon", name: "Keyboard connector", shape: "ffc", pos: [-0.5, 0.26, -0.5], size: [0.65, 0.04, 1.0], color: "#3a3d40",
      blurb: "Flex cable from the keyboard matrix to the EC.", spec: "Row/column matrix" },
    { id: "battery", name: "Battery · ~60 Wh", shape: "battery", pos: [0.6, 0.42, 1.2], size: [10.5, 0.55, 4.4], color: "#1b1d1f", batteryLabel: ["HP", "60", "Wh", "SI03XL Li-polymer · the biggest thing inside"],
      blurb: "The HP SI03XL pack dominates the chassis — physically the largest component by far. With a tiny board and light OS, all the freed space went to battery.", spec: "~60 Wh · fills the chassis" },
    { id: "speakerL", name: "Speaker (left)", shape: "box", pos: [-6.2, 0.3, 0.4], size: [0.5, 0.32, 3.0], color: "#222527",
      blurb: "Vertical speaker strips along both edges (visible flanking the battery in the photo).", spec: "Edge-firing" },
    { id: "speakerR", name: "Speaker (right)", shape: "box", pos: [6.2, 0.3, 0.4], size: [0.5, 0.32, 3.0], color: "#222527",
      blurb: "Vertical speaker strips along both edges (visible flanking the battery in the photo).", spec: "Edge-firing" },
    { id: "hingeL", name: "360° hinge", shape: "hinge", pos: [-5.5, 0.4, -3.95], size: [1.7, 0.48, 0.6], color: "#7d8285",
      blurb: "THE x360 signature: dual-gear hinges rotating a full 360° — laptop, tent, stand, tablet. Display data, touch data and power all flow through cables that flex with every fold.", spec: "Full 360° rotation · 4 postures" },
    { id: "hingeR", name: "360° hinge", shape: "hinge", pos: [5.5, 0.4, -3.95], size: [1.7, 0.48, 0.6], color: "#7d8285",
      blurb: "THE x360 signature: dual-gear hinges rotating a full 360° — laptop, tent, stand, tablet. Display data, touch data and power all flow through cables that flex with every fold.", spec: "Full 360° rotation · 4 postures" },
    { id: "keyboard", name: "Keyboard (other side)", shape: "ghostdeck", pos: [0, 2.2, 0.2], size: [11, 0.2, 4.2], color: "#33424a", ghost: true,
      blurb: "On the flip side — and it auto-disables when you fold past 180° into tablet mode (the hinge angle sensor tells the EC).", spec: "Ghost · disabled in tablet mode" },
    { id: "display", name: "Touch display (in the lid)", shape: "ghostscreen", pos: [0, 3.7, -5.0], size: [11.5, 6.2, 0.2], color: "#22343a", ghost: true,
      blurb: "A touchscreen — a digitizer layer over the pixels reports finger positions. In tablet mode it becomes the only input.", spec: '14" FHD touch · ghost' },
  ],

  traces: [
    ["kbcon", "cpu"], ["cpu", "ram"], ["cpu", "ssd"], ["cpu", "wifi"], ["battery", "motherboard"],
    ["motherboard", "cpu"], ["cpu", "display"], ["keyboard", "kbcon"], ["cpu", "heatpipe"], ["heatpipe", "fan"],
  ],

  scenarios: {
    keypress: { label: "Press a key", icon: "⌨", steps: [
      { from: "keyboard", to: "kbcon", title: "Matrix scan", text: "A key closes a circuit — unless you're folded into tablet mode, where the hinge sensor has told the EC to ignore the keyboard entirely." },
      { from: "kbcon", to: "cpu", title: "Interrupt!", text: "Scancode + interrupt, same as any laptop." },
      { from: "cpu", to: "ram", title: "Driver → app", text: "ChromeOS routes the key event — almost certainly to a Chrome tab, because almost everything here IS a Chrome tab." },
      { from: "ram", to: "cpu", title: "App reacts", text: "The web app's JavaScript handles the keystroke." },
      { from: "cpu", to: "display", title: "Pixel time", text: "The integrated GPU (inside the CPU package) composites and ships the frame to the touch panel." },
    ] },
    newtab: { label: "Open a new tab", icon: "🗗", steps: [
      { from: "keyboard", to: "cpu", title: "Ctrl+T", text: "On a Chromebook this is THE native action — the whole OS is built around it." },
      { from: "cpu", to: "ram", title: "New process", text: "A tab process in the 4–8 GB of soldered RAM; ChromeOS aggressively discards background tabs to fit." },
      { from: "cpu", to: "ssd", title: "Thin cache", text: "The small soldered storage serves cached assets — it's a cache of the cloud, not a library." },
      { from: "cpu", to: "wifi", title: "The lifeline", text: "The request heads out over Wi-Fi — on this machine the network IS the computer." },
      { from: "wifi", to: "ram", title: "Packets return", text: "Parsed into the page in memory." },
      { from: "cpu", to: "display", title: "On screen", text: "Composited by the integrated GPU to the touch panel." },
    ] },
    savefile: { label: "Save a file", icon: "💾", steps: [
      { from: "cpu", to: "ram", title: "Serialize", text: "You hit Save in a web app — the document is in RAM…" },
      { from: "cpu", to: "wifi", title: "Save = upload", text: "…and here's the Chromebook difference: 'save' usually means UPLOAD. The bytes head out over Wi-Fi to Google Drive." },
      { from: "wifi", to: "cpu", title: "Cloud acknowledges", text: "Google's servers confirm the write — your file now lives in a data center, replicated across machines." },
      { from: "cpu", to: "ssd", title: "Local cache", text: "A copy may be cached on the small soldered storage for offline access — but the cloud copy is the real one." },
    ] },
    thermal: { label: "CPU heats up", icon: "🌡", steps: [
      { from: "battery", to: "cpu", title: "Load spike", text: "Even '40 tabs' is light work for the OS — the 15 W chip warms gently." },
      { from: "cpu", to: "heatpipe", title: "Heat moves", text: "Down the slim pipe under its black tape." },
      { from: "heatpipe", to: "fan", title: "Small whoosh", text: "The little fan stirs — you'll rarely hear it. Light OS + low-power chip = quiet life." },
      { from: "fan", to: "cpu", title: "Easy living", text: "Less heat is also why the giant battery lasts all day." },
    ] },
    boot: { label: "Power on", icon: "⏻", steps: [
      { from: "battery", to: "motherboard", title: "Power rails", text: "Regulators wake the (few) rails." },
      { from: "motherboard", to: "cpu", title: "Verified Boot", text: "ChromeOS's signature: a READ-ONLY boot ROM cryptographically verifies the firmware, which verifies the kernel — tampering is detected and the system self-repairs from a backup." },
      { from: "cpu", to: "ssd", title: "Find the OS", text: "The verified kernel loads from soldered storage." },
      { from: "ssd", to: "ram", title: "Kernel loads", text: "ChromeOS — a hardened Linux — copies into RAM." },
      { from: "cpu", to: "display", title: "Hello", text: "Login in ~8 seconds. Verified Boot + tiny OS = one of the fastest boots anywhere." },
    ] },
  },
};

export default chromebook;
