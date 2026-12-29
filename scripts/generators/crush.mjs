import fs from "node:fs";
const sections = [
  { start: 0, header: "ADHD {Crushes}", subtitle: "(unhinged)" },
  { start: 68, header: "Liking them: {warfare}" },
  { start: 170, header: "Instant {research} mode" },
  { start: 370, header: "The {hyperfocus} zone", subtitle: "(basic needs get forgotten)" },
  { start: 461, header: "Texting for {hours}" },
  { start: 565, header: "Can't sit {still}" },
  { start: 671, header: "No {sleep}" },
  { start: 743, header: "Flirting or {nice}?" },
  { start: 857, header: "Too much, {too soon}" },
  { start: 993, header: "Meanwhile: {slow} start" },
  { start: 1058, header: "One day later: {exhausted}" },
];
const b = [];
const add = (frame, word, o = {}) => b.push({ frame, word, ...o });
const host = (o) => ({ id: "host", ...o });
const mate = (o) => ({ id: "partner", ...o });
const HEAD = { x: 300, y: 930 };
// hook
add(0, "ADHD", { speaker: "host", characters: [host({ x: 540, pose: "neutral", eyes: "hearts", mouth: "smile", enter: "grow" })], props: [{ id: "heart", x: 540, y: 520, enter: "float" }], camera: { focus: { x: 540, y: 1000 }, scale: 1.5, frames: 8 } });
add(25, "are", { camera: "reset", characters: [host({ pose: "wave" })] });
add(35, "unhinged.", { characters: [host({ pose: "handsOnHead", eyes: "spiral", mouth: "wide" })], fx: [{ type: "Stamp", text: "UNHINGED", x: 540, y: 700, size: 96, until: 68 }, { type: "Particles", kind: "sparkles", target: "host", until: 68 }] });
// warfare
add(68, "Liking", { props: [{ id: "heart", exit: "fade" }], characters: [host({ x: 300, slide: true, pose: "neutral", eyes: "hearts", mouth: "smile" }), mate({ x: 780, flip: true, pose: "neutral", eyes: "normal", mouth: "smile", enter: "drop" })] });
add(79, "someone", { characters: [mate({ pose: "wave" })] });
add(103, "ADHD", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "ADHD", labelAt: { x: 300, y: 560 }, until: 114 }] });
add(117, "basically", { characters: [host({ eyes: "wide", mouth: "wobbly" }), mate({ pose: "neutral", eyes: "closed", mouth: "smile" })] });
add(136, "emotional", { props: [{ id: "siren", x: 540, y: 560, enter: "pop" }], fx: [{ type: "Glow", target: "siren", until: 170 }] });
add(156, "warfare.", { characters: [host({ pose: "handsOnHead", eyes: "spiral", mouth: "wide" })], fx: [{ type: "Stamp", text: "WARFARE", x: 540, y: 760, size: 90, until: 170 }] });
// research
add(170, "Suddenly,", { props: [{ id: "siren", exit: "pop" }], characters: [host({ pose: "pointing", eyes: "wide", mouth: "open" }), mate({ eyes: "normal" })], speaker: "host" });
add(183, "everything", { props: [{ id: "tabs", x: 540, y: 520, scale: 0.8, text: "12", enter: "drop" }] });
add(208, "about", { fx: [{ type: "DashedLabel", target: "partner", part: "head", label: "everything", labelAt: { x: 780, y: 600 }, until: 232 }] });
add(224, "go", { characters: [host({ pose: "holdPhone", eyes: "side", mouth: "closed" })] });
add(243, "social", { props: [{ id: "tabs", text: "47" }] });
add(252, "media,", { characters: [mate({ pose: "shrug", eyes: "side" })] });
add(266, "remember", { props: [{ id: "tabs", exit: "sink" }, { id: "fact", type: "note", x: 540, y: 520, scale: 0.8, text: "likes tea", rotate: -6, enter: "pop" }], characters: [host({ pose: "handOnChin", eyes: "hearts", mouth: "smile" })] });
add(284, "tiny", { props: [{ id: "fact", text: "hates cilantro", rotate: 5 }] });
add(303, "mentioned", { props: [{ id: "fact", text: "sister's name", rotate: -4 }] });
add(319, "once,", { props: [{ id: "fact", exit: "fade" }], characters: [mate({ pose: "neutral", eyes: "normal", mouth: "smile" })] });
add(343, "about", { camera: { focus: HEAD, scale: 1.7, frames: 15 }, characters: [host({ pose: "neutral", eyes: "hearts", mouth: "smile" })], fx: [{ type: "Particles", kind: "hearts", target: "host", until: 372 }] });
add(361, "all", { fx: [{ type: "ThoughtBubble", target: "host", text: "them", side: "right", until: 372 }] });
// hyperfocus
add(370, "Once", { camera: "reset", characters: [host({ eyes: "spiral", mouth: "closed" })] });
add(390, "hyper-focus", { fx: [{ type: "GreyOut", target: "partner", until: 463 }, { type: "Glow", target: "host", until: 463 }] });
add(410, "zone,", { fx: [{ type: "Stamp", text: "HYPERFOCUS", x: 540, y: 700, size: 84, until: 430 }] });
add(424, "needs", { props: [{ id: "toast", x: 780, y: 560, scale: 0.8, enter: "pop" }, { id: "cup", type: "mug", x: 640, y: 560, scale: 0.8, enter: "pop" }], fx: [{ type: "GreyOut", target: "toast", until: 463 }, { type: "GreyOut", target: "cup", until: 463 }] });
add(438, "forgotten.", { characters: [host({ mouth: "open" })] });
// texting
add(461, "They", { props: [{ id: "toast", exit: "sink" }, { id: "cup", exit: "sink" }], characters: [host({ pose: "holdPhone", eyes: "hearts", mouth: "smile" })] });
add(465, "keep", { fx: [{ type: "SpeechBubble", target: "host", text: "hey!!", side: "right", until: 480 }] });
add(478, "texting,", { fx: [{ type: "SpeechBubble", target: "host", text: "also, wait...", side: "right", until: 500 }] });
add(496, "planning", { characters: [host({ pose: "handOnChin", eyes: "side" })], props: [{ id: "cal", type: "calendar", x: 540, y: 520, scale: 0.8, enter: "grow" }] });
add(515, "future", { props: [{ id: "scen", type: "card", x: 540, y: 330, text: "Scenario #47", enter: "pop" }] });
add(524, "scenarios,", { props: [{ id: "scen", text: "Scenario #48" }] });
add(538, "and", { props: [{ id: "cal", exit: "pop" }, { id: "scen", exit: "pop" }] });
add(540, "suddenly", { props: [{ id: "clk", type: "clock", variant: "skip", x: 540, y: 560, enter: "pop" }], characters: [host({ pose: "holdPhone", eyes: "wide", mouth: "open" })] });
add(554, "hours.", { fx: [{ type: "Stamp", text: "HOURS LATER", x: 540, y: 760, size: 80, until: 565 }] });
// can't sit still
add(565, "They", { props: [{ id: "clk", exit: "pop" }], characters: [mate({ exit: "right" }), host({ x: 300, pose: "handsOnHead", eyes: "wide", mouth: "wobbly" })] });
add(593, "They're", { characters: [host({ x: 700, slide: true, slideFrames: 14, pose: "walk", eyes: "side", mouth: "closed" })] });
add(608, "fidgeting,", { characters: [host({ x: 200, flip: true, slide: true, slideFrames: 14, pose: "walk" })] });
add(624, "replaying", { characters: [host({ x: 540, flip: false, slide: true, slideFrames: 10, pose: "handOnChin", eyes: "side", mouth: "wobbly" })], fx: [{ type: "SpeechBubble", target: "host", text: "Did I sound weird?", side: "right", until: 646 }] });
add(644, "conversation,", { fx: [{ type: "SpeechBubble", target: "host", text: "Why did I say that?!", side: "left", until: 671 }], characters: [host({ pose: "handsOnHead", eyes: "spiral" })] });
// no sleep
add(671, "and", { cut: true, characters: [host({ x: 540, pose: "slumped", eyes: "wide", mouth: "closed" })], props: [{ id: "moon", x: 800, y: 520, layer: "back", enter: "fade" }] });
add(682, "sleep", { props: [{ id: "zzz", x: 780, y: 700, enter: "pop" }] });
add(690, "because", { fx: [{ type: "GreyOut", target: "zzz", until: 745 }] });
add(697, "their", { fx: [{ type: "ThoughtBubble", target: "host", text: "THEM", side: "right", until: 720 }] });
add(703, "brain", { fx: [{ type: "DashedLabel", target: "host", part: "head", label: "brain: LOUD", labelAt: { x: 540, y: 600 }, until: 726 }] });
add(724, "up", { characters: [host({ pose: "handsOnHead", eyes: "spiral", mouth: "wide" })], fx: [{ type: "Particles", kind: "sweat", target: "host", until: 743 }] });
// confusing
add(743, "Then", { props: [{ id: "moon", exit: "fade" }, { id: "zzz", exit: "sink" }], characters: [host({ x: 300, slide: true, pose: "handOnChin", eyes: "side", mouth: "closed" }), mate({ x: 780, flip: true, pose: "neutral", eyes: "normal", mouth: "smile", enter: "float" })] });
add(759, "the", { fx: [{ type: "ThoughtBubble", target: "host", text: "?", side: "right", until: 785 }] });
add(783, "They", { characters: [host({ pose: "shrug", eyes: "wide", mouth: "wobbly" })] });
add(799, "if", { characters: [mate({ pose: "neutral", eyes: "closed", mouth: "smile" })] });
add(819, "flirting", { fx: [{ type: "GhostTwin", target: "partner", color: "red", dx: 50, until: 836 }, { type: "SpeechBubble", target: "partner", text: "hey you ;)", side: "left", until: 836 }] });
add(836, "being", { fx: [{ type: "GhostTwin", target: "partner", color: "blue", dx: 50, until: 857 }, { type: "SpeechBubble", target: "partner", text: "good to see you", side: "left", until: 857 }], characters: [host({ eyes: "spiral" })] });
add(844, "nice.", { fx: [{ type: "Stamp", text: "?!", x: 540, y: 700, size: 120, until: 857 }] });
// oversharing
add(857, "And", { characters: [host({ pose: "celebrate", eyes: "wide", mouth: "wide" }), mate({ pose: "neutral", eyes: "normal", mouth: "smile" })], speaker: "host" });
add(868, "share", { props: [{ id: "pile", x: 540, y: 600, scale: 1.4, enter: "grow" }] });
add(883, "much,", { props: [{ id: "pile", scale: 2.0 }], characters: [mate({ pose: "shrug", eyes: "side", mouth: "wobbly" })] });
add(901, "soon,", { fx: [{ type: "Stamp", text: "TOO SOON", x: 540, y: 740, size: 90, until: 914 }, { type: "Particles", kind: "sweat", target: "partner", until: 930 }] });
add(912, "because", { props: [{ id: "pile", exit: "pop" }], characters: [host({ pose: "neutral", eyes: "hearts", mouth: "smile" })] });
add(934, "head,", { fx: [{ type: "ThoughtBubble", target: "host", text: "we're close!", side: "right", until: 962 }] });
add(947, "this", { props: [{ id: "heart", x: 540, y: 520, scale: 1.3, enter: "pop" }], fx: [{ type: "Glow", target: "heart", until: 993 }] });
add(971, "connection.", { fx: [{ type: "Stamp", text: "DEEP CONNECTION", x: 540, y: 740, size: 66, until: 993 }] });
// meanwhile
add(993, "Meanwhile,", { props: [{ id: "heart", exit: "fade" }], camera: { focus: { x: 780, y: 950 }, scale: 1.5, frames: 15 }, characters: [mate({ pose: "neutral", eyes: "normal", mouth: "closed" }), host({ eyes: "normal" })] });
add(1010, "person", { fx: [{ type: "DashedLabel", target: "partner", part: "head", label: "just getting to know them", labelAt: { x: 780, y: 640 }, until: 1042 }] });
add(1031, "them.", { characters: [mate({ eyes: "side", mouth: "smile" })] });
add(1042, undefined, { note: "pause before After", camera: "reset" });
// exhausted
add(1058, "After", { props: [{ id: "bat", type: "battery", x: 540, y: 520, text: "80%", enter: "pop" }], characters: [host({ pose: "neutral", eyes: "normal", mouth: "closed" }), mate({ pose: "neutral", eyes: "normal", mouth: "smile" })] });
add(1075, "day", { props: [{ id: "bat", text: "60%" }] });
add(1090, "about", { props: [{ id: "bat", text: "40%" }], characters: [host({ eyes: "side" })] });
add(1097, "them,", { props: [{ id: "bat", text: "20%" }], fx: [{ type: "Particles", kind: "hearts", target: "host", until: 1109 }] });
add(1107, "they're", { characters: [host({ pose: "slumped", eyes: "closed", mouth: "frown" }), mate({ exit: "right" })] });
add(1116, "completely", { props: [{ id: "bat", text: "3%" }] });
add(1127, "exhausted,", { fx: [{ type: "Stamp", text: "EXHAUSTED", x: 540, y: 760, size: 90, until: 1146 }] });
add(1144, "but", { props: [{ id: "bat", exit: "sink" }], characters: [host({ pose: "holdPhone", eyes: "hearts", mouth: "smile" })] });
add(1149, "somehow", { props: [{ id: "phone", x: 780, y: 1000, enter: "float" }], fx: [{ type: "Glow", target: "phone", until: 1186 }] });
add(1158, "still", { characters: [host({ eyes: "spiral" })] });
add(1165, "can't", { characters: [host({ mouth: "wobbly" })] });
add(1172, "stop.", { fx: [{ type: "Particles", kind: "hearts", target: "host", until: 1186 }] });
b.sort((x, y) => x.frame - y.frame);
fs.writeFileSync("videos/adhd-crush/beats.json", JSON.stringify({ fps: 30, durationInFrames: 1186, audio: "voiceover.fast.wav", sections, beats: b }, null, 2));
// snap word-tagged beats to start-2 of the nearest matching word (within 30 frames)
{
  const W = JSON.parse(fs.readFileSync("videos/adhd-crush/words.json", "utf8"));
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9']/g, "");
  const out = JSON.parse(fs.readFileSync("videos/adhd-crush/beats.json", "utf8"));
  for (const bt of out.beats) {
    if (!bt.word) continue;
    const c = W.filter((w) => norm(w.word) === norm(bt.word));
    if (!c.length) continue;
    const best = c.reduce((a, w) => (Math.abs(w.start * 30 - bt.frame) < Math.abs(a.start * 30 - bt.frame) ? w : a));
    if (Math.abs(best.start * 30 - bt.frame) <= 30) bt.frame = Math.max(0, Math.floor(best.start * 30) - 2);
  }
  out.beats.sort((x, y) => x.frame - y.frame);
  fs.writeFileSync("videos/adhd-crush/beats.json", JSON.stringify(out, null, 2));
}
