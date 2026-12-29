import fs from "node:fs";
const V = "videos/adhd-hidden-signs/";
const sections = [
  { start: 0, header: "{Hidden} signs of ADHD", subtitle: "(5 of them)" },
  { start: 58, header: "Sign {1}: guessing the twist" },
  { start: 176, header: "Sign {2}: song on repeat" },
  { start: 294, header: "Sign {3}: the 4 PM appointment" },
  { start: 434, header: "Sign {4}: revenge bedtime" },
  { start: 642, header: "Sign {5}: random energy" },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const H = (o) => ({ id: "host", ...o });
const N = (n, until) => ({ type: "Stamp", text: `#${n}`, x: 540, y: 700, size: 170, until });
// hook
add(0, "5", { speaker: "host", characters: [H({ x: 540, pose: "neutral", eyes: "normal", mouth: "smile", enter: "grow" })], fx: [{ type: "Stamp", text: "5 SIGNS", x: 540, y: 700, size: 120, until: 58 }] });
add(26, "signs", { characters: [H({ pose: "pointing", eyes: "wide", mouth: "open" })] });
add(48, "ADHD.", { characters: [H({ pose: "handOnChin", eyes: "side", mouth: "closed" })], fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 58 }] });
// 1 twist
add(58, "1.", { characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })], fx: [N(1, 80)] });
add(72, "guess", { props: [{ id: "tv", type: "laptop", x: 760, y: 1450, enter: "pop" }], fx: [{ type: "ThoughtBubble", target: "host", text: "it's the twin!", side: "right", until: 91 }], characters: [H({ pose: "pointing", eyes: "wide", mouth: "smile" })] });
add(81, "twist", { fx: [{ type: "Stamp", text: "TWIST!", x: 760, y: 1150, size: 80, until: 100 }] });
add(93, "in", { props: [{ id: "ten", type: "card", x: 540, y: 380, text: "FIRST 10 MINUTES", enter: "pop" }] });
add(120, "minutes.", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 137 }], characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "wide" })] });
add(137, "Quick", { props: [{ id: "ten", exit: "pop" }, { id: "tv", exit: "pop" }, { id: "bulb", x: 760, y: 560, enter: "pop" }], characters: [H({ pose: "handOnChin", eyes: "wide", mouth: "smile" })] });
add(155, "recognition.", { fx: [{ type: "Glow", target: "bulb", until: 176 }, { type: "DashedLabel", target: "host", part: "head", label: "pattern recognition", labelAt: { x: 300, y: 600 }, until: 176 }] });
// 2 song
add(176, "2.", { props: [{ id: "bulb", exit: "pop" }], characters: [H({ pose: "neutral", eyes: "normal", mouth: "smile" })], fx: [N(2, 198)] });
add(189, "play", { props: [{ id: "music", x: 760, y: 560, enter: "float" }], characters: [H({ pose: "wave", eyes: "hearts", mouth: "smile" })] });
add(203, "song", { fx: [{ type: "Glow", target: "music", until: 258 }] });
add(210, "50", { fx: [{ type: "Stamp", text: "x50", x: 540, y: 700, size: 150, until: 236 }] });
add(236, "in", { props: [{ id: "rep", type: "card", x: 540, y: 380, text: "SAME SONG. AGAIN.", enter: "pop" }] });
add(253, "because", { props: [{ id: "rep", exit: "pop" }], characters: [H({ pose: "neutral", eyes: "closed", mouth: "smile" })] });
add(273, "their", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "brain: quiet", labelAt: { x: 300, y: 600 }, until: 294 }] });
add(283, "brain.", { fx: [{ type: "Particles", kind: "hearts", target: "host", until: 294 }] });
// 3 appointment
add(294, "3.", { props: [{ id: "music", exit: "sink" }], characters: [H({ pose: "neutral", eyes: "normal", mouth: "closed" })], fx: [N(3, 318)] });
add(299, "A", { props: [{ id: "appt", type: "calendar", text: "4 PM", x: 760, y: 560, enter: "pop" }] });
add(312, "appointment", { characters: [H({ eyes: "side" })] });
add(324, "cancels", { fx: [{ type: "GreyOut", target: "appt", until: 377 }, { type: "Stamp", text: "WHOLE DAY GONE", x: 540, y: 760, size: 70, until: 366 }], characters: [H({ pose: "slumped", eyes: "closed", mouth: "frown" })] });
add(366, "day.", { characters: [H({ eyes: "side" })] });
add(377, "They", { props: [{ id: "appt", exit: "fade" }, { id: "todo", type: "checkbox", x: 760, y: 700, enter: "pop" }], characters: [H({ pose: "handOnChin", eyes: "side", mouth: "wobbly" })] });
add(385, "start", { fx: [{ type: "GreyOut", target: "todo", until: 434 }, { type: "DashedLabel", target: "host", part: "head", label: "can't start", labelAt: { x: 300, y: 600 }, until: 415 }] });
add(415, "until", { props: [{ id: "clk", type: "clock", variant: "skip", x: 760, y: 1050, scale: 0.8, enter: "pop" }] });
add(431, "over.", { props: [{ id: "clk", exit: "pop" }, { id: "todo", exit: "pop" }], characters: [H({ pose: "celebrate", eyes: "closed", mouth: "smile" })] });
// 4 revenge bedtime
add(434, "4.", { cut: true, props: [{ id: "moon", x: 780, y: 560, text: "", layer: "back", enter: "fade" }], characters: [H({ pose: "slumped", eyes: "wide", mouth: "closed" })], fx: [N(4, 456)] });
add(449, "bedtime", { props: [{ id: "bed", type: "card", x: 540, y: 380, text: "BEDTIME: 11 PM", enter: "pop" }] });
add(464, "procrastination.", { props: [{ id: "bed", text: "BEDTIME: ... later" }], fx: [{ type: "Stamp", text: "REVENGE", x: 540, y: 740, size: 100, until: 500 }] });
add(500, "After", { props: [{ id: "bed", exit: "pop" }, { id: "bat", type: "battery", text: "5%", x: 540, y: 420, enter: "pop" }], characters: [H({ pose: "slumped", eyes: "teary", mouth: "frown" })] });
add(530, "they", { props: [{ id: "bat", exit: "pop" }, { id: "phone", x: 780, y: 1000, enter: "float" }], characters: [H({ pose: "holdPhone", eyes: "side", mouth: "smile" })] });
add(538, "scroll", { fx: [{ type: "Glow", target: "phone", until: 642 }] });
add(560, "2am", { props: [{ id: "t2", type: "card", x: 540, y: 380, text: "2 AM", enter: "pop" }], fx: [{ type: "Stamp", text: "2 AM", x: 540, y: 740, size: 110, until: 575 }] });
add(583, "a", { props: [{ id: "t2", exit: "pop" }], fx: [{ type: "ThoughtBubble", target: "host", text: "my time", side: "right", until: 627 }], characters: [H({ eyes: "hearts" })] });
add(625, "theirs.", { fx: [{ type: "Particles", kind: "hearts", target: "host", until: 642 }] });
// 5 energy
add(642, "5.", { cut: true, props: [{ id: "phone", exit: "pop" }, { id: "moon", exit: "fade" }], characters: [H({ x: 540, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })], fx: [N(5, 664)] });
add(651, "Random", { props: [{ id: "zap", type: "bolt", x: 840, y: 560, enter: "pop" }, { id: "be", type: "battery", text: "100%", x: 240, y: 560, enter: "pop" }], characters: [H({ pose: "celebrate", eyes: "wide", mouth: "wide" })] });
add(659, "bursts", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 700 }] });
add(683, "energy.", { fx: [{ type: "Glow", target: "zap", until: 700 }] });
add(700, "Out", { props: [{ id: "zap", exit: "pop" }, { id: "be", exit: "pop" }], characters: [H({ pose: "shrug", eyes: "wide", mouth: "open" })] });
add(707, "nowhere,", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 725 }] });
add(725, "they", { props: [{ id: "dishes", x: 220, y: 1540, enter: "pop" }, { id: "mess", type: "pile", x: 860, y: 1560, enter: "pop" }], characters: [H({ x: 400, slide: true, slideFrames: 8, pose: "walk", eyes: "wide", mouth: "smile" })] });
add(735, "clean", { characters: [H({ x: 680, slide: true, slideFrames: 8, pose: "pointing" })], fx: [{ type: "Particles", kind: "sparkles", target: "dishes", until: 760 }] });
add(745, "the", { characters: [H({ x: 400, slide: true, slideFrames: 8, pose: "walk" })] });
add(756, "house", { characters: [H({ x: 680, slide: true, slideFrames: 8, pose: "pointing" })], fx: [{ type: "Particles", kind: "sparkles", target: "mess", until: 770 }] });
add(765, "at", { props: [{ id: "dishes", exit: "sink" }, { id: "mess", exit: "sink" }], characters: [H({ x: 540, slide: true, pose: "celebrate", eyes: "spiral", mouth: "wide" })] });
add(769, "1am.", { props: [{ id: "moon", x: 780, y: 560, text: "", layer: "back", enter: "fade" }], fx: [{ type: "Stamp", text: "1 AM", x: 540, y: 700, size: 130, until: 800 }] });
b.sort((x, y) => x.frame - y.frame);
fs.writeFileSync(V + "beats.json", JSON.stringify({ fps: 30, durationInFrames: 800, audio: "voiceover.tight.wav", sections, beats: b }, null, 2));
const W = JSON.parse(fs.readFileSync(V + "words.json", "utf8"));
const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
const out = JSON.parse(fs.readFileSync(V + "beats.json", "utf8"));
for (const bt of out.beats) {
  if (!bt.word) continue;
  const c = W.filter((w) => norm(w.word) === norm(bt.word));
  if (!c.length) continue;
  const best = c.reduce((a, w) => (Math.abs(w.start * 30 - bt.frame) < Math.abs(a.start * 30 - bt.frame) ? w : a));
  if (Math.abs(best.start * 30 - bt.frame) <= 30) bt.frame = Math.max(0, Math.floor(best.start * 30) - 2);
}
out.beats.sort((x, y) => x.frame - y.frame);
fs.writeFileSync(V + "beats.json", JSON.stringify(out, null, 2));
