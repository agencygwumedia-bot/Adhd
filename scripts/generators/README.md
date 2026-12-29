# Beat generators

Each file builds `videos/<slug>/beats.json` for one video from a list of `add(frame, word, {...})` calls,
then snaps every word-tagged beat to 2 frames before its word in `words.json`.
Run from the repo root, e.g. `node scripts/generators/crush.mjs`. They are a convenience, not required:
`beats.json` is the hand-editable source of truth and can be edited directly.
