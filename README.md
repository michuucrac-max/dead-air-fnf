# DEAD AIR

An independent **Friday Night Funkin'** mod for the official game's **0.8.x** release family. DEAD AIR uses the official V-Slice / Polymod content format; it is not a Psych Engine mod.

## Current build: 0.1.1 — First playable prototype

Included:
- **STATION OPEN** — the first visible Story Mode level.
- **Dialtone** — an original 110 BPM instrumental, with Easy, Normal and Hard charts.
- An original mod browser icon and Story Mode title graphic.
- A dependency-free local validation script.

The prototype temporarily uses the game's built-in BF, GF, Dad and `mainStage` assets. Marlow's original character, radio-station stage, vocals, cutscenes and later songs are not included yet.

## Compatibility

- Official Friday Night Funkin' 0.8.x desktop builds.
- Polymod API metadata: `0.8.0`.
- Song metadata format: `2.2.4` (official 2.2.x compatibility rule).
- Song chart format: `2.0.0` (official 2.0.x compatibility rule).
- No Psych Engine, Kade Engine, Codename Engine, custom executable, or base-game file replacement.

## Install

1. Download and extract the ZIP.
2. Copy the **`DEAD-AIR`** folder into the official game's `mods` folder.
3. Confirm `_polymod_meta.json` is directly inside `mods/DEAD-AIR/`.
4. Launch FNF and enable DEAD AIR from the Mods menu, if your build displays it.

## Validate

With Node.js 20 or newer:

```sh
node tools/validate-mod.mjs
```

The validator checks metadata, schema versions, chart notes, level-to-song references, PNG assets and OGG audio. It does not replace a manual in-game test.

## Next milestones

1. Replace Dad with Marlow using original character assets.
2. Build the radio station stage and add character vocals.
3. Add the other two songs and Week 1 dialogue/cutscenes.
4. Test each target official 0.8.x desktop build before publishing a release.

## Credits and notices

DEAD AIR is an independent fan-made project, not affiliated with or endorsed by The Funkin' Crew. Friday Night Funkin' and its original assets remain the property of their respective owners. This repository does not redistribute base-game assets. The custom audio and artwork in this prototype were created for DEAD AIR.
