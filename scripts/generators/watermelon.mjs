import fs from "node:fs";
const sections = [
  { start: 0, header: "The {Watermelon} Theory", subtitle: "(executive function, explained)" },
  { start: 139, header: "One big juicy {watermelon}" },
  { start: 206, header: "Most people: {snack}" },
  { start: 326, header: "ADHD: {obstacle course}", subtitle: "(Executive function)" },
  { start: 448, header: "Step 1: lift the {heavy} thing" },
  { start: 539, header: "Everything gets {sticky}" },
  { start: 622, header: "Decisions, {decisions}" },
  { start: 753, header: "Then comes {cleanup}" },
  { start: 868, header: "Wait... {trash bags}?" },
  { start: 920, header: "Now I'm {exhausted}" },
  { start: 1001, header: "Still {want} it..." },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const host = (o) => ({ id: "host", ...o });
const fr = (o) => ({ id: "friend", ...o });
const M = (o) => ({ id: "melon", type: "melon", ...o });
add(0, "explaining", { speaker: "host", characters: [host({ x: 300, pose: "neutral", eyes: "normal", mouth: "smile" })], props: [M({ x: 760, y: 1480, enter: "pop" })] });
add(21, "ADHD", { characters: [host({ pose: "pointing", mouth: "open" })] });
add(52, "function", { fx: [{ type: "Glow", target: "melon", until: 139 }], characters: [host({ eyes: "wide" })] });
add(82, "you're", { characters: [host({ pose: "shrug", mouth: "smile" })] });
add(94, "five", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 112 }] });
add(110, "watermelon", { fx: [{ type: "Stamp", text: "WATERMELON", x: 540, y: 700, size: 96, until: 137 }] });
add(133, "theory", { characters: [host({ pose: "handOnChin", eyes: "side", mouth: "closed" })] });
add(139, "There's", { characters: [host({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "smile" }), fr({ x: 780, flip: true, pose: "neutral", eyes: "normal", mouth: "smile", enter: "right" })] });
add(155, "a", { props: [M({ x: 540, scale: 1.1, y: 1500 })] });
add(166, "juicy", { fx: [{ type: "Particles", kind: "sparkles", target: "melon", until: 190 }, { type: "Glow", target: "melon", until: 206 }] });
add(176, "watermelon", { fx: [{ type: "DashedLabel", target: "melon", label: "watermelon", labelAt: { x: 540, y: 1100 }, until: 206 }] });
add(197, "on", { characters: [host({ eyes: "side" })] });
add(206, "Most", { characters: [fr({ eyes: "hearts", mouth: "smile" }), host({ eyes: "side", mouth: "closed" })] });
add(223, "look", { characters: [fr({ eyes: "wide", mouth: "open" })] });
add(242, "think,", { characters: [fr({ pose: "handOnChin", eyes: "hearts" })] });
add(249, "Ooh,", { speaker: "friend", fx: [{ type: "SpeechBubble", target: "friend", text: "Ooh, a snack!", side: "left", until: 285 }] });
add(285, "So", { characters: [fr({ pose: "neutral", mouth: "smile" })], speaker: "host" });
add(300, "cut", { props: [{ id: "knife", x: 540, y: 1250, rotate: -18, enter: "pop" }], characters: [fr({ pose: "pointing" })] });
add(311, "up", { props: [M({ variant: "slice", scale: 0.9, y: 1560 })] });
add(323, "eat", { props: [{ id: "knife", exit: "pop" }], characters: [fr({ pose: "neutral", eyes: "closed", mouth: "smile" })], fx: [{ type: "Particles", kind: "hearts", target: "friend", until: 345 }] });
add(326, "An", { props: [M({ variant: "", scale: 1.0, x: 540, y: 1480 })], characters: [fr({ eyes: "normal" })] });
add(332, "ADHD", { characters: [host({ pose: "neutral", eyes: "normal", mouth: "closed" })] });
add(341, "brain", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "ADHD brain", labelAt: { x: 320, y: 480 }, until: 372 }] });
add(354, "doesn't", { characters: [host({ eyes: "wide" })] });
add(372, "see", { fx: [{ type: "DashedLabel", target: "melon", label: "a watermelon?", labelAt: { x: 540, y: 1120 }, until: 403 }] });
add(403, "It", { characters: [host({ eyes: "spiral", pose: "handsOnHead", mouth: "wide" }), fr({ exit: "right" })] });
add(407, "sees", { props: [M({ exit: "pop" }), { id: "hurdles", x: 700, y: 1560, layer: "back", enter: "pop" }] });
add(421, "obstacle", { fx: [{ type: "Stamp", text: "OBSTACLE COURSE", x: 540, y: 700, size: 72, until: 448 }] });
add(448, "First,", { characters: [host({ pose: "neutral", eyes: "wide", mouth: "open" })], props: [{ id: "hurdles", exit: "pop" }, M({ x: 760, y: 1480, scale: 1, enter: "pop" })] });
add(479, "lift", { props: [M({ y: 1250, rotate: 6 })], characters: [host({ eyes: "closed", mouth: "wobbly", pose: "handsOnHead" })], fx: [{ type: "Particles", kind: "sweat", target: "host", until: 500 }] });
add(496, "heavy", { fx: [{ type: "DashedLabel", target: "melon", label: "HEAVY", labelAt: { x: 760, y: 1000 }, until: 508 }] });
add(500, "then", { props: [M({ y: 1480, rotate: 0 })], characters: [host({ pose: "handOnChin", eyes: "side", mouth: "closed" })] });
add(508, "find", { props: [{ id: "knife", x: 760, y: 1000, enter: "pop" }] });
add(518, "knife", { fx: [{ type: "Glow", target: "knife", until: 539 }] });
add(527, "big", { props: [{ id: "knife", scale: 1.4, rotate: -10 }] });
add(539, "The", { props: [{ id: "knife", exit: "pop" }], characters: [host({ pose: "neutral", eyes: "wide", mouth: "open" })] });
add(545, "counter's", { props: [{ id: "sticky", x: 760, y: 1620, layer: "back", enter: "pop" }] });
add(577, "sticky.", { fx: [{ type: "DashedLabel", target: "sticky", label: "sticky counter", labelAt: { x: 760, y: 1350 }, until: 588 }] });
add(588, "I'm", { characters: [host({ pose: "handsOnHead", eyes: "wide" })] });
add(607, "get", { characters: [host({ pose: "shrug", eyes: "teary", mouth: "wobbly" })], fx: [{ type: "DashedLabel", target: "host", part: "body", label: "sticky me", labelAt: { x: 540, y: 850 }, until: 622 }] });
add(622, "What", { props: [{ id: "sticky", exit: "pop" }, M({ exit: "pop" })], characters: [host({ pose: "handOnChin", eyes: "normal", mouth: "closed" })] });
add(629, "container", { props: [{ id: "box", type: "container", text: "?", x: 760, y: 900, enter: "pop" }] });
add(664, "in?", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 672 }] });
add(672, "Slices", { props: [{ id: "box", exit: "pop" }, { id: "sl", type: "melon", variant: "slice", x: 760, y: 1000, enter: "pop" }], characters: [host({ eyes: "side" })] });
add(693, "cubes?", { props: [{ id: "cu", type: "container", text: "CUBES", x: 760, y: 1000, enter: "pop" }, { id: "sl", exit: "pop" }] });
add(712, "Rind", { props: [{ id: "cu", exit: "pop" }, { id: "rind", type: "melon", variant: "rind", x: 760, y: 1000, enter: "pop" }], characters: [host({ eyes: "spiral", mouth: "open" })] });
add(734, "no", { fx: [{ type: "Stamp", text: "RIND? NO RIND?", x: 540, y: 720, size: 68, until: 753 }] });
add(753, "Then", { props: [{ id: "rind", exit: "pop" }], characters: [host({ pose: "slumped", eyes: "closed", mouth: "frown" })] });
add(773, "clean", { props: [{ id: "dishes", x: 760, y: 1000, enter: "pop" }] });
add(787, "throw", { props: [{ id: "dishes", exit: "pop" }, { id: "rind", type: "melon", variant: "rind", x: 760, y: 1100, enter: "pop" }, { id: "bag", type: "trashBag", x: 560, y: 1400, enter: "pop" }], characters: [host({ pose: "neutral", eyes: "normal" })] });
add(805, "rind,", { props: [{ id: "rind", x: 560, y: 1250 }] });
add(814, "and", { props: [{ id: "rind", exit: "sink" }] });
add(830, "sit", { props: [{ id: "clk", type: "clock", variant: "melting", x: 540, y: 700, enter: "pop" }], characters: [host({ eyes: "side", mouth: "wobbly" })] });
add(847, "trash", { fx: [{ type: "Particles", kind: "sweat", target: "bag", until: 868 }] });
add(862, "too", { fx: [{ type: "Stamp", text: "WAY TOO LONG", x: 540, y: 460, color: "#D7263D", size: 80, until: 868 }] });
add(868, "Wait,", { props: [{ id: "bag", exit: "pop" }, { id: "clk", exit: "pop" }], characters: [host({ pose: "handsOnHead", eyes: "wide", mouth: "wide" })] });
add(880, "do", { characters: [host({ pose: "handOnChin", eyes: "side", mouth: "open" })] });
add(906, "trash", { props: [{ id: "bag", type: "trashBag", variant: "none", x: 760, y: 1000, enter: "pop" }] });
add(920, "bags?", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 934 }] });
add(920, "Now", { props: [{ id: "bag", exit: "pop" }], characters: [host({ pose: "slumped", eyes: "closed", mouth: "frown" })] });
add(930, "exhausted,", { props: [{ id: "battery", x: 540, y: 620, text: "5%", enter: "pop" }] });
add(955, "haven't", { props: [M({ x: 760, y: 1480, enter: "pop" })], characters: [host({ eyes: "teary" })] });
add(971, "touched", { fx: [{ type: "DashedLabel", target: "melon", label: "untouched", labelAt: { x: 760, y: 1120 }, until: 1001 }] });
add(985, "watermelon.", { fx: [{ type: "Glow", target: "melon", until: 1015 }] });
add(1001, "I", { props: [{ id: "battery", exit: "pop" }], characters: [host({ eyes: "normal", mouth: "wobbly" })] });
add(1015, "want", { characters: [host({ eyes: "hearts", mouth: "smile" })], fx: [{ type: "Particles", kind: "hearts", target: "host", until: 1030 }] });
add(1030, "It", { characters: [host({ pose: "slumped", eyes: "closed", mouth: "frown" })] });
add(1034, "just", { fx: [{ type: "GreyOut", target: "melon", until: 1087 }] });
add(1058, "worth", { fx: [{ type: "Stamp", text: "NOT WORTH IT", x: 540, y: 700, size: 84, until: 1087 }] });
add(1069, "anymore.", { characters: [host({ eyes: "teary", mouth: "wobbly" })] });
b.sort((x, y) => x.frame - y.frame);
// words.json spellings
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
fs.writeFileSync("videos/adhd-watermelon/beats.json", JSON.stringify({ fps: 30, durationInFrames: 1087, audio: "voiceover.tight.wav", sections, beats: b }, null, 2));
