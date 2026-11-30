import { Config } from "@remotion/cli/config";
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
// Per-video inputs (voiceover, words.json, beats.json, end-card assets) live in /videos/<slug>/
// and are served as static files: staticFile("<slug>/voiceover.mp3").
Config.setPublicDir("./videos");
