# Compatibility contract

DEAD AIR targets the official Friday Night Funkin' 0.8.x desktop release family.

- `_polymod_meta.json`: `api_version` stays at `0.8.0`.
- Song metadata: official `2.2.x` schema family; this prototype uses `2.2.4`.
- Song chart: official `2.0.x` schema family; this prototype uses `2.0.0`.
- Story levels: `data/levels/<level-id>.json`, format version `1.0.0`.
- Song files: `data/songs/<song-id>/<song-id>-metadata.json`, `<song-id>-chart.json`, and `songs/<song-id>/Inst.ogg`.

Do not add Psych Engine `pack.json`, Psych Lua gameplay scripts, or `data/weeks` structures. Do not patch, replace, or bundle the official game executable.

Automated checks validate project data and required assets. A real in-game smoke test must still be performed on each target official 0.8.x desktop build before declaring a release fully verified.
