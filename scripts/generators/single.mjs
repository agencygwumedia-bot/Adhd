import fs from "node:fs";
const V = "videos/adhd-single/";
const sections = [
  { start: 0, header: "Single for {years}" },
  { start: 94, header: "Not for lack of {love}" },
  { start: 137, header: "They know {who they are}" },
  { start: 180, header: "Their own {world}", subtitle: "(routines & priorities)" },
  { start: 249, header: "No one to {complete} them" },
  { start: 306, header: "New people {add}" },
  { start: 406, header: "Still {figuring} it out", subtitle: "(feels very different)" },
  { start: 496, header: "Smarter. More {alive}." },
  { start: 585, header: "Suddenly {exciting}" },
  { start: 721, header: "A new {version} of themselves" },
  { start: 783, header: "Big changes hit {hard}" },
  { start: 971, header: "Falling for who you {become}" },
  { start: 1074, header: "{Follow} along" },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const H = (o) => ({ id: "host", ...o });
const P = (o) => ({ id: "partner", ...o });
// hook
add(0, "Some", { speaker: "host", characters: [H({ x: 540, pose: "neutral", eyes: "normal", mouth: "closed", enter: "fade" })] });
add(13, "stay", { props: [{ id: "cal", type: "calendar", variant: "same", x: 540, y: 520, enter: "pop" }] });
add(33, "years", { fx: [{ type: "Stamp", text: "YEARS", x: 540, y: 780, size: 96, until: 60 }] });
add(60, "no", { characters: [H({ pose: "shrug", eyes: "side" })] });
add(67, "excites", { props: [{ id: "cal", exit: "pop" }, { id: "bolt", x: 780, y: 560, enter: "pop" }], fx: [{ type: "GreyOut", target: "bolt", until: 94 }] });
add(82, "them", { characters: [H({ pose: "slumped", eyes: "closed", mouth: "closed" })] });
add(88, "enough.", { fx: [{ type: "Stamp", text: "NO SPARK", x: 540, y: 740, size: 90, until: 94 }] });
// love
add(94, "Not", { props: [{ id: "bolt", exit: "sink" }], characters: [H({ pose: "neutral", eyes: "hearts", mouth: "smile" })] });
add(103, "because", { props: [{ id: "heart", x: 540, y: 520, enter: "float" }] });
add(129, "want", { fx: [{ type: "Glow", target: "heart", until: 137 }] });
add(136, "love.", { fx: [{ type: "Particles", kind: "hearts", target: "host", until: 160 }] });
// who they are
add(137, "They", { props: [{ id: "heart", exit: "fade" }], characters: [H({ pose: "armsCrossed", eyes: "normal", mouth: "smile" })] });
add(150, "already", { fx: [{ type: "DashedLabel", target: "host", part: "body", label: "I know who I am", labelAt: { x: 540, y: 760 }, until: 180 }] });
add(170, "who", { characters: [H({ eyes: "closed" })] });
// world
add(180, "They", { characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "smile" })] });
add(207, "routines,", { props: [{ id: "alarm", x: 780, y: 560, enter: "pop" }] });
add(231, "priorities,", { props: [{ id: "list", type: "note", x: 540, y: 470, text: "PRIORITIES", rotate: -4, enter: "pop" }] });
// complete
add(249, "and", { characters: [H({ pose: "armsCrossed", eyes: "side" })] });
add(269, "looking", { characters: [H({ eyes: "normal", mouth: "closed" })] });
add(303, "complete", { fx: [{ type: "Stamp", text: "ALREADY WHOLE", x: 540, y: 780, size: 70, until: 308 }] });
// new person adds
add(306, "So", { characters: [P({ x: 780, flip: true, pose: "wave", eyes: "normal", mouth: "smile", enter: "right" })], props: [{ id: "alarm", exit: "pop" }] });
add(343, "along,", { characters: [P({ x: 650, slide: true, slideFrames: 20, pose: "walk" })] });
add(359, "add", { props: [{ id: "plus", type: "card", x: 540, y: 450, text: "+ one more thing", enter: "pop" }], characters: [P({ pose: "neutral" })] });
add(381, "but", { characters: [H({ eyes: "wide" })] });
add(400, "change", { props: [{ id: "plus", exit: "pop" }], fx: [{ type: "DashedLabel", target: "host", part: "body", label: "still me", labelAt: { x: 300, y: 760 }, until: 406 }] });
// figuring out (cut)
add(406, "But", { cut: true, props: [{ id: "list", exit: "pop" }], characters: [P({ exit: "right" }), H({ x: 540, slide: false, pose: "handOnChin", eyes: "side", mouth: "closed" })] });
add(417, "someone", { fx: [{ type: "ThoughtBubble", target: "host", text: "who am I?", side: "right", until: 470 }] });
add(440, "figuring", { props: [{ id: "mag", type: "magnifier", x: 800, y: 620, enter: "pop" }], characters: [H({ eyes: "spiral", pose: "shrug", mouth: "wobbly" })] });
add(454, "themselves", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "figuring it out", labelAt: { x: 540, y: 600 }, until: 483 }] });
add(483, "very", { props: [{ id: "mag", exit: "pop" }], characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" }), P({ x: 780, flip: true, pose: "neutral", eyes: "normal", mouth: "smile", enter: "left" })] });
add(488, "different.", { fx: [{ type: "Stamp", text: "DIFFERENT", x: 540, y: 740, size: 92, until: 496 }] });
// smarter, confident, alive
add(496, "Someone", { characters: [P({ pose: "wave", eyes: "hearts", mouth: "smile" }), H({ eyes: "wide", mouth: "open" })] });
add(541, "smarter,", { props: [{ id: "bulb", x: 540, y: 520, enter: "pop" }], fx: [{ type: "Glow", target: "bulb", until: 556 }], characters: [H({ eyes: "hearts", mouth: "smile" })] });
add(556, "confident,", { props: [{ id: "bulb", exit: "pop" }, { id: "gauge", variant: "full", text: "CONFIDENT", x: 540, y: 520, enter: "pop" }], characters: [H({ pose: "armsCrossed" })] });
add(574, "alive.", { props: [{ id: "gauge", exit: "pop" }, { id: "bat", type: "battery", text: "100%", x: 540, y: 520, enter: "pop" }], characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "wide" })], fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 585 }] });
// exciting
add(585, "And", { props: [{ id: "bat", exit: "pop" }], characters: [H({ pose: "neutral", mouth: "smile" })] });
add(610, "person", { fx: [{ type: "DashedLabel", target: "partner", part: "head", label: "that person", labelAt: { x: 780, y: 600 }, until: 622 }] });
add(620, "becomes", { fx: [{ type: "Glow", target: "partner", until: 664 }] });
add(632, "incredibly", { fx: [{ type: "Stamp", text: "EXCITING", x: 540, y: 740, size: 96, until: 649 }, { type: "Particles", kind: "sparkles", target: "partner", until: 664 }] });
add(649, "exciting,", { camera: { focus: { x: 540, y: 1000 }, scale: 1.4, frames: 14 }, characters: [H({ eyes: "hearts", mouth: "wide" }), P({ eyes: "hearts", mouth: "smile" })] });
add(662, "because", { camera: "reset", characters: [H({ eyes: "normal", mouth: "smile" })] });
add(690, "getting", { fx: [{ type: "SpeechBubble", target: "host", text: "Nice to meet you!", side: "right", until: 721 }], characters: [H({ pose: "wave" })] });
// new version
add(721, "They're", { characters: [H({ pose: "neutral", eyes: "wide", mouth: "closed" })] });
add(733, "discovering", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 756 }], characters: [H({ eyes: "side" })] });
add(756, "a", { fx: [{ type: "GhostTwin", target: "host", color: "blue", dx: -80, until: 783 }], characters: [H({ eyes: "hearts", mouth: "smile", pose: "celebrate" })] });
add(763, "version", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "new version of me", labelAt: { x: 300, y: 600 }, until: 783 }] });
add(778, "themselves.", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 783 }] });
// big changes
add(783, "That's", { characters: [P({ exit: "right" }), H({ x: 540, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })], props: [{ id: "zap", type: "bolt", x: 540, y: 520, enter: "pop" }] });
add(800, "attraction", { props: [{ id: "zap", exit: "pop" }, { id: "heart", x: 540, y: 520, enter: "pop" }] });
add(818, "hits", { fx: [{ type: "Stamp", text: "HITS HARD", x: 540, y: 740, size: 96, until: 838 }] });
add(829, "hard", { characters: [H({ pose: "handsOnHead", eyes: "spiral", mouth: "wide" })] });
add(847, "big", { props: [{ id: "heart", exit: "pop" }, { id: "chg", type: "card", x: 540, y: 400, text: "BIG LIFE CHANGE", enter: "pop" }], characters: [H({ pose: "neutral", eyes: "wide", mouth: "closed" })] });
add(880, "starting", { props: [{ id: "chg", text: "STARTING COLLEGE" }, { id: "lap", type: "laptop", x: 780, y: 1500, enter: "pop" }] });
add(902, "moving", { props: [{ id: "chg", text: "MOVING SOMEWHERE NEW" }, { id: "lap", exit: "pop" }, { id: "door", x: 780, y: 1440, enter: "pop" }], characters: [H({ x: 400, slide: true, slideFrames: 20, pose: "walk" })] });
add(941, "coming", { props: [{ id: "chg", text: "A BREAKUP" }, { id: "door", exit: "pop" }, { id: "heart2", type: "heart", x: 780, y: 1500, scale: 0.8, enter: "pop" }], characters: [H({ x: 540, slide: true, pose: "slumped", eyes: "teary", mouth: "frown" })], fx: [{ type: "GreyOut", target: "heart2", until: 971 }] });
// falling for who you become
add(971, "You're", { props: [{ id: "chg", exit: "pop" }, { id: "heart2", exit: "fade" }], characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" }), P({ x: 780, flip: true, pose: "wave", eyes: "normal", mouth: "smile", enter: "right" })] });
add(991, "falling", { characters: [H({ eyes: "hearts", mouth: "smile" })], fx: [{ type: "Particles", kind: "hearts", target: "host", until: 1019 }] });
add(1011, "person.", { fx: [{ type: "Particles", kind: "hearts", target: "partner", until: 1019 }] });
add(1019, "You're", { characters: [H({ pose: "handOnChin", eyes: "side" }), P({ pose: "neutral" })] });
add(1045, "who", { fx: [{ type: "GhostTwin", target: "host", color: "blue", dx: -80, until: 1074 }] });
add(1055, "become", { fx: [{ type: "Glow", target: "host", until: 1074 }], characters: [H({ pose: "celebrate", eyes: "hearts", mouth: "wide" })] });
add(1065, "around", { characters: [P({ eyes: "hearts", mouth: "smile" })] });
// follow along
add(1074, "If", { characters: [P({ exit: "right" }), H({ x: 540, slide: true, pose: "wave", eyes: "hearts", mouth: "smile" })] });
add(1092, "sense", { characters: [H({ pose: "pointing", eyes: "wide", mouth: "open" })] });
add(1114, "follow", { fx: [{ type: "Stamp", text: "FOLLOW", x: 540, y: 720, size: 110, until: 1138 }, { type: "Particles", kind: "hearts", target: "host", until: 1138 }] });
b.sort((x, y) => x.frame - y.frame);
fs.writeFileSync(V + "beats.json", JSON.stringify({ fps: 30, durationInFrames: 1138, audio: "voiceover.tight.wav", sections, beats: b }, null, 2));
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
