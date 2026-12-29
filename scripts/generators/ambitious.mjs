import fs from "node:fs";
const V = "videos/adhd-ambitious/";
const sections = [
  { start: 0, header: "The {Ambitious} ADHD" },
  { start: 63, header: "Big wins feel like {failures}" },
  { start: 213, header: "Everyone says {incredible}" },
  { start: 362, header: "They know what they're {capable} of" },
  { start: 463, header: "Best days: {hours}, not a week" },
  { start: 627, header: "The impossible feels {normal}" },
  { start: 767, header: "The {bar} moves up", subtitle: "(set by their best days)" },
  { start: 853, header: "{Next} day, same desk" },
  { start: 1055, header: "Not {procrastination}" },
  { start: 1105, header: "Falling short of their {own} standard" },
  { start: 1210, header: "The ADHD {ambition gap}" },
  { start: 1267, header: "Best days vs {worst} days" },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const H = (o) => ({ id: "host", ...o });
const F = (o) => ({ id: "friend", ...o });
const P = (o) => ({ id: "partner", ...o });
const BR = (o) => ({ id: "brain", ...o });
const HEAD = { x: 300, y: 930 };
// hook
add(0, "The", { speaker: "host", characters: [H({ x: 540, pose: "celebrate", eyes: "normal", mouth: "smile", enter: "drop" })], props: [{ id: "trophy", x: 540, y: 470, text: "WIN", enter: "grow" }], fx: [{ type: "Glow", target: "trophy", until: 63 }] });
add(11, "Ambitious", { fx: [{ type: "Stamp", text: "AMBITIOUS", x: 540, y: 700, size: 90, until: 44 }] });
add(42, "ADHD.", { characters: [H({ pose: "handsOnHead", eyes: "spiral", mouth: "wide" })], camera: { focus: { x: 540, y: 1000 }, scale: 1.4, frames: 8 } });
add(54, undefined, { camera: "reset" });
// 1 wins feel like failures
add(63, "The", { characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })], props: [{ id: "trophy", x: 760, y: 1500, enter: "pop" }] });
add(70, "weirdest", { characters: [H({ pose: "handOnChin", eyes: "side" })] });
add(99, "ambitious", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "ambitious", labelAt: { x: 300, y: 560 }, until: 128 }] });
add(130, "ADHD", { characters: [H({ eyes: "normal", mouth: "smile", pose: "neutral" })] });
add(156, "biggest", { props: [{ id: "trophy", scale: 1.4 }] });
add(168, "wins", { fx: [{ type: "Particles", kind: "sparkles", target: "trophy", until: 195 }] });
add(180, "feel", { characters: [H({ eyes: "wide", mouth: "wobbly" })] });
add(199, "failures.", { characters: [H({ pose: "slumped", eyes: "teary", mouth: "frown" })], fx: [{ type: "GreyOut", target: "trophy", until: 213 }, { type: "Stamp", text: "FAILURE?", x: 540, y: 700, size: 90, color: "#D7263D", until: 213 }] });
// 2 incredible
add(213, "They", { props: [{ id: "trophy", exit: "pop" }], characters: [H({ x: 540, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" }), F({ x: 140, pose: "neutral", eyes: "normal", mouth: "smile", enter: "left" }), P({ x: 940, flip: true, pose: "neutral", eyes: "normal", mouth: "smile", enter: "right" })] });
add(219, "accomplish", { props: [{ id: "trophy", x: 540, y: 520, text: "WIN", enter: "pop" }], characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "wide" })] });
add(243, "everyone", { characters: [F({ pose: "celebrate", eyes: "hearts", mouth: "wide" }), P({ pose: "celebrate", eyes: "hearts", mouth: "wide" })], fx: [{ type: "Particles", kind: "hearts", target: "friend", until: 270 }, { type: "Particles", kind: "hearts", target: "partner", until: 270 }] });
add(256, "around", { fx: [{ type: "SpeechBubble", target: "friend", text: "Amazing!", side: "right", until: 285 }] });
add(267, "them", { fx: [{ type: "SpeechBubble", target: "partner", text: "Wow!", side: "left", until: 285 }] });
add(289, "incredible", { fx: [{ type: "Stamp", text: "INCREDIBLE", x: 540, y: 760, size: 88, until: 305 }] });
add(308, "still", { props: [{ id: "trophy", exit: "sink" }], characters: [F({ exit: "fade" }), P({ exit: "fade" }), H({ pose: "slumped", eyes: "side", mouth: "frown" })] });
add(322, "like", { fx: [{ type: "ThoughtBubble", target: "host", text: "more?", side: "right", until: 362 }] });
add(346, "have", { characters: [H({ eyes: "teary", mouth: "wobbly" })] });
add(357, "more.", { fx: [{ type: "Stamp", text: "MORE.", x: 540, y: 740, size: 100, until: 362 }] });
// 3 capable
add(364, "Because", { characters: [H({ x: 300, slide: true, pose: "pointing", eyes: "normal", mouth: "open" })], speaker: "host" });
add(379, "isn't", { characters: [H({ pose: "neutral", eyes: "side", mouth: "closed" })] });
add(403, "don't", { characters: [H({ eyes: "wide", mouth: "frown" })] });
add(423, "they're", { props: [{ id: "target", x: 760, y: 620, text: "BEST", enter: "drop" }] });
add(434, "capable", { fx: [{ type: "Glow", target: "target", until: 463 }], characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "smile" })] });
add(448, "they've", { characters: [H({ pose: "handOnChin", eyes: "wide" })] });
add(453, "seen", { fx: [{ type: "ThoughtBubble", target: "host", text: "seen it", side: "right", until: 463 }] });
// 4 best days: hours not a week
add(465, "There", { props: [{ id: "target", exit: "fade" }, { id: "laptop", x: 300, y: 1330, enter: "pop" }], characters: [H({ pose: "sitDesk", eyes: "normal", mouth: "closed" })] });
add(469, "are", { props: [{ id: "cal", type: "calendar", x: 760, y: 560, enter: "pop" }] });
add(491, "brain", { fx: [{ type: "Glow", target: "host", until: 625 }], characters: [H({ eyes: "wide", mouth: "smile" })] });
add(500, "clicks,", { fx: [{ type: "Stamp", text: "CLICK!", x: 540, y: 700, size: 110, until: 515 }] });
add(518, "build,", { props: [{ id: "cal", exit: "pop" }, { id: "c1", type: "card", x: 760, y: 520, text: "BUILT", enter: "pop" }] });
add(535, "create,", { props: [{ id: "c2", type: "card", x: 760, y: 640, text: "CREATED", enter: "pop" }] });
add(557, "finish", { props: [{ id: "c3", type: "card", x: 760, y: 760, text: "FINISHED", enter: "pop" }] });
add(572, "few", { props: [{ id: "clk", type: "clock", variant: "skip", x: 540, y: 520, enter: "pop" }] });
add(577, "hours", { fx: [{ type: "Stamp", text: "A FEW HOURS", x: 540, y: 760, size: 76, until: 589 }] });
add(594, "someone", { props: [{ id: "c1", exit: "pop" }, { id: "c2", exit: "pop" }, { id: "c3", exit: "pop" }, { id: "clk", exit: "pop" }], characters: [F({ x: 780, flip: true, pose: "sitDesk", eyes: "normal", mouth: "closed", enter: "right" })] });
add(614, "a", { props: [{ id: "wk", type: "calendar", x: 540, y: 560, enter: "pop" }] });
add(616, "week.", { fx: [{ type: "Stamp", text: "A WEEK", x: 540, y: 760, size: 90, until: 627 }], characters: [F({ eyes: "closed", mouth: "frown" })] });
// 5 impossible feels normal
add(627, "And", { props: [{ id: "wk", exit: "pop" }, { id: "laptop", exit: "pop" }], characters: [F({ exit: "right" }), H({ x: 540, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })], speaker: "host" });
add(640, "where", { characters: [H({ eyes: "side", pose: "handOnChin" })] });
add(655, "strange.", { characters: [H({ eyes: "spiral", mouth: "wide" })], fx: [{ type: "Particles", kind: "sweat", target: "host", until: 672 }] });
add(672, "Once", { camera: { focus: HEAD, scale: 1.0, frames: 4 }, characters: [H({ pose: "celebrate", eyes: "closed", mouth: "smile" })] });
add(678, "performed", { fx: [{ type: "Glow", target: "host", until: 715 }] });
add(703, "level,", { fx: [{ type: "Stamp", text: "LEVEL UP", x: 540, y: 700, size: 96, until: 715 }] });
add(719, "impossible", { camera: "reset", props: [{ id: "boulder", x: 540, y: 1470, layer: "back", enter: "grow" }], characters: [H({ pose: "handsOnHead", eyes: "wide", mouth: "wide" })] });
add(728, "starts", { fx: [{ type: "DashedLabel", target: "boulder", label: "impossible", labelAt: { x: 540, y: 1040 }, until: 738 }] });
add(738, "feeling", { props: [{ id: "boulder", scale: 0.45, y: 1580 }] });
add(749, "normal.", { props: [{ id: "boulder", exit: "sink" }], characters: [H({ pose: "neutral", eyes: "normal", mouth: "smile" })], fx: [{ type: "Stamp", text: "NORMAL", x: 540, y: 740, size: 100, until: 767 }] });
// 6 bar
add(767, "They've", { characters: [H({ x: 300, slide: true, pose: "shrug", eyes: "wide", mouth: "wobbly" })] });
add(777, "accidentally", { fx: [{ type: "Particles", kind: "sweat", target: "host", until: 800 }] });
add(798, "set", { props: [{ id: "bars", text: "90,10", variant: "Best day,Normal day", x: 760, y: 1300, enter: "pop" }] });
add(809, "bar", { props: [{ id: "bars", text: "90,90", variant: "Best day,The bar" }], fx: [{ type: "Glow", target: "bars", until: 853 }] });
add(836, "best", { characters: [H({ pose: "handOnChin", eyes: "hearts", mouth: "smile" })] });
add(844, "days.", { fx: [{ type: "Stamp", text: "BEST DAYS", x: 540, y: 760, size: 90, until: 853 }] });
// 7 next day
add(853, "So", { props: [{ id: "bars", exit: "pop" }], characters: [H({ x: 540, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })] });
add(865, "next", { props: [{ id: "nd", type: "card", x: 540, y: 380, text: "NEXT DAY", enter: "pop" }] });
add(890, "they", { props: [{ id: "nd", exit: "pop" }], characters: [H({ pose: "sitDesk", eyes: "normal", mouth: "closed" })] });
add(908, "desk,", { props: [{ id: "laptop", x: 540, y: 1330, enter: "pop" }] });
add(932, "knowing", { characters: [H({ eyes: "wide", mouth: "smile" })] });
add(949, "what", { props: [{ id: "plan", type: "note", x: 800, y: 560, text: "THE PLAN", rotate: 5, enter: "pop" }] });
add(975, "done,", { props: [{ id: "chk", type: "checkbox", x: 800, y: 780, enter: "pop" }] });
add(987, "but", { fx: [{ type: "GreyOut", target: "plan", until: 1055 }, { type: "GreyOut", target: "chk", until: 1055 }], characters: [H({ pose: "holdPhone", eyes: "side", mouth: "closed" })] });
add(992, "spend", { props: [{ id: "phone", x: 240, y: 560, enter: "float" }], fx: [{ type: "Glow", target: "phone", until: 1055 }] });
add(997, "hour", { props: [{ id: "clk2", type: "clock", variant: "skip", x: 540, y: 400, enter: "pop" }] });
add(1030, "unable", { characters: [H({ eyes: "spiral", mouth: "wobbly" })], fx: [{ type: "Particles", kind: "sweat", target: "host", until: 1050 }] });
add(1047, "start,", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "can't start", labelAt: { x: 540, y: 600 }, until: 1055 }] });
// 8 not procrastination
add(1055, "it", { props: [{ id: "phone", exit: "pop" }, { id: "clk2", exit: "pop" }, { id: "plan", exit: "pop" }, { id: "chk", exit: "pop" }, { id: "laptop", exit: "pop" }], characters: [H({ pose: "slumped", eyes: "closed", mouth: "frown" })] });
add(1070, "feel", { fx: [{ type: "SpeechBubble", target: "host", text: "it's not laziness...", side: "right", until: 1105 }] });
add(1080, "procrastination.", { characters: [H({ eyes: "teary", mouth: "wobbly" })] });
// 9 standard
add(1105, "It", { characters: [H({ x: 300, slide: true, pose: "slumped", eyes: "side", mouth: "frown" })], props: [{ id: "std", type: "bars", text: "90,30", variant: "Standard,Today", x: 760, y: 1300, enter: "pop" }] });
add(1116, "falling", { characters: [H({ eyes: "teary" })] });
add(1127, "short", { fx: [{ type: "DashedLabel", target: "std", label: "the gap", labelAt: { x: 760, y: 1010 }, until: 1140 }] });
add(1140, "standard", { fx: [{ type: "Glow", target: "std", until: 1210 }] });
add(1165, "already", { props: [{ id: "trophy", x: 540, y: 470, text: "WIN", enter: "pop" }] });
add(1173, "proven", { fx: [{ type: "Stamp", text: "PROVEN", x: 540, y: 700, size: 96, until: 1198 }] });
add(1196, "can", { characters: [H({ eyes: "hearts", mouth: "smile", pose: "neutral" })] });
add(1202, "reach.", { characters: [H({ eyes: "side", mouth: "closed" })] });
// 10 gap w/ brain
add(1210, "That's", { props: [{ id: "trophy", exit: "pop" }, { id: "std", exit: "pop" }], characters: [H({ x: 200, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" }), BR({ x: 830, flip: true, pose: "wave", eyes: "normal", mouth: "smile", enter: "pop" })], speaker: "brain" });
add(1219, "the", { characters: [BR({ pose: "pointing" })] });
add(1235, "ambition", { props: [{ id: "gap", type: "bars", text: "95,20", variant: "Best,Worst", x: 540, y: 1250, scale: 0.65, enter: "grow" }] });
add(1253, "gap.", { fx: [{ type: "DashedLabel", target: "gap", label: "the ambition gap", labelAt: { x: 540, y: 960 }, until: 1267 }] });
// 11 best vs worst
add(1267, "Once", { characters: [H({ eyes: "wide" }), BR({ pose: "neutral" })] });
add(1279, "seen", { camera: { focus: { x: 540, y: 1200 }, scale: 1.2, frames: 18 }, characters: [H({ eyes: "hearts", mouth: "smile" })] });
add(1297, "can", { fx: [{ type: "Glow", target: "gap", until: 1340 }] });
add(1333, "best", { characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "wide" })] });
add(1349, "it's", { camera: "reset", characters: [H({ pose: "slumped", eyes: "side", mouth: "frown" }), BR({ pose: "shrug", eyes: "normal", mouth: "frown" })] });
add(1361, "accept", { characters: [H({ eyes: "teary", mouth: "wobbly" })] });
add(1388, "on", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "worst days", labelAt: { x: 200, y: 600 }, until: 1416 }] });
add(1413, "worst.", { characters: [H({ eyes: "closed", mouth: "frown" })] });
b.sort((x, y) => x.frame - y.frame);
fs.writeFileSync(V + "beats.json", JSON.stringify({ fps: 30, durationInFrames: 1416, audio: "voiceover.tight.wav", sections, beats: b }, null, 2));
// snap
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
