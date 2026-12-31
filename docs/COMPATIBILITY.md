# Official Friday Night Funkin' 0.8.x compatibility

DEAD AIR targets the official game's Polymod API compatibility window:

```text
>=0.8.0 <0.9.0
```

The mod metadata uses `"api_version": "0.8.0"`. This is intentional: the official 0.8.x game line uses the 0.8.0 mod API compatibility rule for this release family.

## Required conventions

- Root metadata filename: `_polymod_meta.json`.
- Custom levels: `data/levels/<level-id>.json`.
- Song metadata and chart: `data/songs/<song-id>/<song-id>-metadata.json` and `<song-id>-chart.json`.
- Song audio: `songs/<song-id>/`.
- Custom content is loaded by the official Polymod system; do not edit or bundle the game executable.

## Explicit exclusions

The project must not introduce Psych Engine-specific files such as `pack.json`, `mods/<mod>/data/weeks/`, Psych Lua scripts, or Psych chart layouts. Do not add dependencies on a community engine fork.

## Test matrix

| Game | Target |
|---|---|
| Official FNF 0.8.0 | Supported API range |
| Official FNF 0.8.1 | Supported API range |
| Official FNF 0.8.x patches | Supported when the game reports API 0.8.x |
| FNF 0.9.0 or newer | Not targeted by this compatibility contract |

Always perform an in-game smoke test on the exact official game build before publishing a release.
