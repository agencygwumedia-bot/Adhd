import fs from "node:fs";
const V = "videos/adhd-sidequest/";
const sections = [
  { start: 0, header: "ADHD {Side Quests}" },
  { start: 56, header: "Main quest: {clean the room}" },
  { start: 100, header: "Side quest 1: {laundry}" },
  { start: 181, header: "Side quest 2: {water bottle}" },
  { start: 290, header: "Side quest 3: {the kitchen}" },
  { start: 382, header: "Side quest 4: {that text}" },
  { start: 438, header: "20 minutes later: {whales}" },
  { start: 592, header: "The {weirdest} part" },
  { start: 655, header: "New {emergencies}" },
  { start: 717, header: "Wait... {why}?" },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const H = (o) => ({ id: "host", ...o });
const Q = (id, text, y, o = {}) => ({ id, type: "card", x: 540, y, text, enter: "pop", ...o });
// hook
add(0, "a", { speaker: "host", characters: [H({ x: 540, pose: "neutral", eyes: "normal", mouth: "smile", enter: "fade" })] });
add(33, "side", { characters: [H({ pose: "pointing", eyes: "wide", mouth: "open" })], fx: [{ type: "Stamp", text: "SIDE QUESTS", x: 540, y: 700, size: 100, until: 56 }] });
add(45, "questing.", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 56 }] });
// main quest
add(56, "They", { characters: [H({ x: 200, slide: true, pose: "neutral", eyes: "normal", mouth: "smile" })], props: [Q("mq", "MAIN QUEST: CLEAN ROOM", 300), { id: "mess", type: "pile", x: 760, y: 1560, enter: "pop" }] });
add(70, "cleaning", { fx: [{ type: "Particles", kind: "sparkles", target: "host", until: 95 }], characters: [H({ pose: "celebrate", mouth: "wide" })] });
// laundry
add(100, "notice", { characters: [H({ pose: "pointing", eyes: "wide", mouth: "open" })], props: [{ id: "shirt", x: 560, y: 1520, scale: 0.8, enter: "drop" }] });
add(108, "a", { props: [Q("q1", "SIDE QUEST: LAUNDRY", 390)] });
add(119, "shirt,", { fx: [{ type: "DashedLabel", target: "shirt", label: "dirty shirt", labelAt: { x: 560, y: 1230 }, until: 135 }] });
add(135, "carry", { props: [{ id: "shirt", exit: "fade" }], characters: [H({ x: 620, slide: true, slideFrames: 34, pose: "walk", eyes: "normal", mouth: "closed" })] });
add(152, "toward", { props: [{ id: "basket", x: 850, y: 1530, enter: "pop" }] });
add(170, "laundry.", { characters: [H({ pose: "neutral", mouth: "smile" })] });
// bottle
add(181, "On", { props: [{ id: "basket", exit: "fade" }, Q("q2", "SIDE QUEST: WATER BOTTLE", 480)], characters: [H({ x: 400, slide: true, slideFrames: 18, pose: "walk" })] });
add(200, "spot", { props: [{ id: "bottle", x: 150, y: 1530, enter: "pop" }], characters: [H({ eyes: "wide", pose: "pointing", mouth: "open" })] });
add(216, "empty", { fx: [{ type: "DashedLabel", target: "bottle", label: "empty", labelAt: { x: 150, y: 1260 }, until: 247 }] });
add(247, "and", { props: [{ id: "bottle", exit: "fade" }], characters: [H({ x: 560, slide: true, slideFrames: 22, pose: "walk", eyes: "normal" })] });
add(262, "sink", { props: [{ id: "sink", x: 830, y: 1500, enter: "pop" }] });
add(274, "wash", { fx: [{ type: "Particles", kind: "sparkles", target: "sink", until: 290 }], characters: [H({ pose: "celebrate", eyes: "closed", mouth: "smile" })] });
// kitchen
add(290, "There,", { cut: true, props: [{ id: "sink", x: 830 }, { id: "mess", exit: "pop" }, { id: "dishes", x: 460, y: 1540, enter: "pop" }], characters: [H({ x: 200, pose: "neutral", eyes: "normal", mouth: "closed" })] });
add(295, "they", { characters: [H({ eyes: "wide" })] });
add(306, "the", { props: [Q("q3", "SIDE QUEST: WIPE COUNTER", 570)] });
add(308, "kitchen", { fx: [{ type: "DashedLabel", target: "dishes", label: "messy kitchen", labelAt: { x: 460, y: 1300 }, until: 330 }] });
add(326, "messy,", { characters: [H({ pose: "handsOnHead", eyes: "wide", mouth: "wobbly" })] });
add(340, "start", { characters: [H({ x: 340, slide: true, slideFrames: 8, pose: "pointing", eyes: "normal", mouth: "smile" })] });
add(347, "wiping", { characters: [H({ x: 200, slide: true, slideFrames: 8 })] });
add(356, "counter,", { characters: [H({ x: 340, slide: true, slideFrames: 8 })] });
// text
add(374, "and", { props: [{ id: "dishes", exit: "pop" }, { id: "sink", exit: "pop" }], characters: [H({ x: 300, slide: true, pose: "neutral", eyes: "normal", mouth: "closed" })] });
add(384, "suddenly", { characters: [H({ pose: "handsOnHead", eyes: "wide", mouth: "wide" })], fx: [{ type: "Stamp", text: "WAIT!", x: 540, y: 700, size: 100, until: 397 }] });
add(395, "remember", { props: [{ id: "phone", x: 760, y: 1000, enter: "float" }, Q("q4", "SIDE QUEST: REPLY TO TEXT", 660)], fx: [{ type: "Glow", target: "phone", until: 438 }] });
add(411, "unanswered", { fx: [{ type: "DashedLabel", target: "phone", label: "unanswered", labelAt: { x: 760, y: 780 }, until: 438 }], characters: [H({ eyes: "side", mouth: "wobbly" })] });
// 20 minutes later
add(438, "Twenty", { cut: true, props: [{ id: "phone", exit: "pop" }, { id: "clk", type: "clock", variant: "skip", x: 840, y: 1250, scale: 0.8, enter: "pop" }, { id: "laptop", x: 300, y: 1330, enter: "pop" }], characters: [H({ x: 300, pose: "sitDesk", eyes: "normal", mouth: "closed" })], fx: [{ type: "Stamp", text: "20 MIN LATER", x: 800, y: 850, size: 60, until: 470 }] });
add(467, "deep", { characters: [H({ eyes: "spiral", mouth: "open" })], fx: [{ type: "Glow", target: "host", until: 530 }] });
add(477, "documentary", { props: [Q("q5", "SIDE QUEST: WHALE DOCUMENTARY", 750)] });
add(511, "whales", { props: [{ id: "clk", exit: "pop" }, { id: "whale", x: 760, y: 1000, enter: "pop" }] });
add(523, "sleep,", { fx: [{ type: "Particles", kind: "sparkles", target: "whale", until: 540 }], characters: [H({ eyes: "wide", mouth: "smile" })] });
add(542, "room", { props: [{ id: "mess", type: "pile", x: 760, y: 1560, enter: "pop" }], fx: [{ type: "DashedLabel", target: "mess", label: "room: untouched", labelAt: { x: 760, y: 1340 }, until: 592 }] });
add(565, "exactly", { characters: [H({ eyes: "side", mouth: "closed" })], fx: [{ type: "Stamp", text: "STILL A MESS", x: 800, y: 850, size: 56, until: 592 }] });
// weirdest part
add(592, "The", { props: [{ id: "whale", exit: "fade" }, { id: "laptop", exit: "pop" }, { id: "mess", exit: "pop" }], characters: [H({ x: 540, pose: "shrug", eyes: "normal", mouth: "open" })] });
add(613, "They", { characters: [H({ pose: "neutral", eyes: "side", mouth: "closed" })] });
add(637, "avoiding", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "not avoiding it", labelAt: { x: 540, y: 600 }, until: 655 }] });
// emergencies
add(655, "Their", { props: [{ id: "siren", x: 200, y: 1300, enter: "pop" }], characters: [H({ eyes: "wide", mouth: "wide", pose: "handsOnHead" })] });
add(677, "surfacing", { props: [{ id: "n1", type: "note", x: 860, y: 1000, text: "EMERGENCY #6", rotate: 6, enter: "pop" }] });
add(695, "emergencies", { props: [{ id: "n2", type: "note", x: 860, y: 1300, text: "EMERGENCY #7", rotate: -7, enter: "pop" }], fx: [{ type: "Particles", kind: "sweat", target: "host", until: 717 }] });
// forgot why
add(717, "until", { props: [{ id: "siren", exit: "pop" }, { id: "n1", exit: "pop" }, { id: "n2", exit: "pop" }], characters: [H({ pose: "handOnChin", eyes: "spiral", mouth: "wobbly" })] });
add(723, "they", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 745 }] });
add(729, "forgot", { fx: [{ type: "GreyOut", target: "mq", until: 783 }], characters: [H({ pose: "shrug", eyes: "wide" })] });
add(747, "stood", { characters: [H({ pose: "neutral", eyes: "side", mouth: "closed" })] });
add(762, "first", { characters: [H({ eyes: "side" })] });
add(769, "place.", { fx: [{ type: "Stamp", text: "QUEST FORGOTTEN", x: 760, y: 1000, size: 56, until: 783 }], characters: [H({ eyes: "spiral", mouth: "wide" })] });
b.sort((x, y) => x.frame - y.frame);
fs.writeFileSync(V + "beats.json", JSON.stringify({ fps: 30, durationInFrames: 783, audio: "voiceover.tight.wav", sections, beats: b }, null, 2));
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
