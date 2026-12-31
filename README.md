# DEAD AIR

A standalone **Friday Night Funkin'** mod built for the official game, using its V-Slice / Polymod mod format.

> **Target:** official Friday Night Funkin' API 0.8.x  
> **Polymod API tag:** `0.8.0`  
> **Mod version:** `0.1.0`

## Compatibility rules

- Target the official Friday Night Funkin' desktop game, API `>=0.8.0 <0.9.0`.
- Use the official Polymod/V-Slice content layout.
- Do not use Psych Engine, Kade Engine, Codename Engine, or another engine fork.
- Do not add engine source code or require a custom game executable.
- Keep the mod folder itself installable: `_polymod_meta.json` must remain at its root.

## Install

1. Run the official FNF 0.8.x desktop game once so it creates its `mods` directory.
2. Copy this repository folder into that directory. The final path should look like `<FNF installation>/mods/dead-air-fnf/_polymod_meta.json` (the folder name may be changed, as long as the metadata file stays directly inside it).
3. Restart the game. If your build has an in-game mod manager, enable **DEAD AIR** there.

Do not place another wrapper folder between `mods` and `_polymod_meta.json`.

## Project layout

```text
dead-air-fnf/
├── _polymod_meta.json
├── data/
│   ├── levels/          # Story Mode levels
│   ├── songs/           # Song metadata and chart JSON
│   ├── characters/      # Character definitions
│   └── stages/          # Stage definitions
├── images/
│   ├── characters/
│   ├── stages/
│   └── storymenu/titles/
├── songs/               # OGG audio, grouped by song ID
├── scripts/             # Official Polymod/HScript scripts, when needed
├── docs/
└── tools/
```

### Official song layout

Each custom song will follow the official format:

- `data/songs/<song-id>/<song-id>-metadata.json`
- `data/songs/<song-id>/<song-id>-chart.json`
- `songs/<song-id>/Inst.ogg`
- Voice tracks in `songs/<song-id>/`, named for the characters used by the chart.

A song must be included in a level under `data/levels/` to appear in the normal Story Mode / Freeplay flow.

## Current status

This first commit is the compatibility-ready mod shell. It is intended to be detected by the official mod loader, but it does **not** contain a playable song yet. Songs, charts, characters, stages, and artwork will be added in the same official format.

## Validate locally

Requires Node.js 20 or newer:

```sh
node tools/validate-mod.mjs
```

The validator checks the mod metadata and JSON syntax. It does not replace launching the game and testing the mod in the actual official 0.8.x executable.

## Official references

- [Official FNF modding documentation](https://funkincrew.github.io/funkin-modding-docs/)
- [Official mod metadata guide](https://funkincrew.github.io/funkin-modding-docs/01-fundamentals/01-01-the-metadata-file.html)
- [Official custom song guide](https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-02-adding-the-custom-song.html)
- [Official custom level guide](https://funkincrew.github.io/funkin-modding-docs/02-custom-songs-and-custom-levels/02-03-adding-a-custom-level.html)
