import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const warnings = [];
const exists = async (file) => access(path.join(root, file)).then(() => true).catch(() => false);
const readJson = async (file) => {
  try { return JSON.parse(await readFile(path.join(root, file), 'utf8')); }
  catch (error) { errors.push(`${file}: ${error.message}`); return null; }
};

async function listJson(dir) {
  const results = [];
  async function walk(current) {
    let items;
    try { items = await readdir(path.join(root, current), { withFileTypes: true }); }
    catch (error) { if (error.code !== 'ENOENT') errors.push(`${current}: ${error.message}`); return; }
    for (const item of items) {
      const rel = path.posix.join(current, item.name);
      if (item.isDirectory()) await walk(rel);
      else if (item.isFile() && item.name.endsWith('.json')) results.push(rel);
    }
  }
  await walk(dir);
  return results;
}

const meta = await readJson('_polymod_meta.json');
if (meta) {
  if (meta.api_version !== '0.8.0') errors.push('api_version must be 0.8.0 for official FNF 0.8.x.');
  if (typeof meta.title !== 'string' || !meta.title.trim()) errors.push('title must be a non-empty string.');
  if (!/^[0-9]+[.][0-9]+[.][0-9]+(?:-[0-9A-Za-z.-]+)?(?:[+][0-9A-Za-z.-]+)?$/.test(meta.mod_version ?? '')) errors.push('mod_version must be valid SemVer.');
}
const allJson = await listJson('data');
for (const file of allJson) await readJson(file);

const iconPath = path.join(root, '_polymod_icon.png');
const icon = await readFile(iconPath).catch(() => null);
if (icon && icon.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') errors.push('_polymod_icon.png is not a PNG.');
if (!icon) warnings.push('_polymod_icon.png is not in this source checkout; the downloadable mod package includes it.');
if (await exists('pack.json')) errors.push('pack.json is a Psych Engine manifest and is not allowed.');
if (await exists('data/weeks')) errors.push('data/weeks is a Psych Engine layout; official levels belong in data/levels.');

const songMeta = await readJson('data/songs/dialtone/dialtone-metadata.json');
const songChart = await readJson('data/songs/dialtone/dialtone-chart.json');
if (songMeta) {
  if (!/^2[.]2[.][0-9]+$/.test(songMeta.version ?? '')) errors.push('Dialtone metadata must use the official 2.2.x format.');
  if (songMeta.timeFormat !== 'ms') errors.push('Dialtone must use milliseconds as its time format.');
  if (!Array.isArray(songMeta.timeChanges) || songMeta.timeChanges.length === 0 || songMeta.timeChanges[0].t !== 0 || !(songMeta.timeChanges[0].bpm > 0)) errors.push('Dialtone must define an initial BPM change at t=0.');
  if (!Array.isArray(songMeta.playData?.difficulties) || songMeta.playData.difficulties.length === 0) errors.push('Dialtone must declare at least one difficulty.');
}
if (songChart && songMeta) {
  if (!/^2[.]0[.][0-9]+$/.test(songChart.version ?? '')) errors.push('Dialtone chart must use the official 2.0.x format.');
  if (!Array.isArray(songChart.events)) errors.push('Dialtone chart events must be an array.');
  if (!songChart.scrollSpeed || typeof songChart.scrollSpeed !== 'object') errors.push('Dialtone chart must define scrollSpeed.');
  for (const difficulty of songMeta.playData?.difficulties ?? []) {
    const notes = songChart.notes?.[difficulty];
    if (!Array.isArray(notes)) { errors.push(`Dialtone is missing notes for difficulty: ${difficulty}.`); continue; }
    let previousTime = -Infinity;
    for (let i = 0; i < notes.length; i++) {
      const note = notes[i];
      if (!Number.isFinite(note.t) || !Number.isInteger(note.d) || note.d < 0 || note.d > 7) { errors.push(`Dialtone ${difficulty} note ${i} has an invalid time or lane.`); break; }
      if (note.t < previousTime) { errors.push(`Dialtone ${difficulty} notes are not sorted by time.`); break; }
      if (note.l !== undefined && (!Number.isFinite(note.l) || note.l < 0)) { errors.push(`Dialtone ${difficulty} note ${i} has an invalid hold length.`); break; }
      previousTime = note.t;
    }
  }
}
const ogg = await readFile(path.join(root, 'songs/dialtone/Inst.ogg')).catch(() => null);
if (ogg && ogg.subarray(0, 4).toString('ascii') !== 'OggS') errors.push('songs/dialtone/Inst.ogg is not an OGG file.');
if (!ogg) warnings.push('Dialtone OGG is not in this source checkout; the downloadable mod package includes it.');

const level = await readJson('data/levels/station-open.json');
if (level) {
  if (!Array.isArray(level.songs) || level.songs.length === 0) errors.push('STATION OPEN must reference at least one song.');
  for (const songId of level.songs ?? []) {
    if (!await exists(`data/songs/${songId}/${songId}-metadata.json`)) errors.push(`Level song ${songId} has no metadata.`);
    if (!await exists(`data/songs/${songId}/${songId}-chart.json`)) errors.push(`Level song ${songId} has no chart.`);
    if (!await exists(`songs/${songId}/Inst.ogg`)) warnings.push(`Level song ${songId} has no OGG in this source checkout; use the complete downloadable package.`);
  }
  if (level.titleAsset && !await exists(`images/${level.titleAsset}.png`)) warnings.push('STATION OPEN title artwork is only present in the downloadable mod package.');
}
if (errors.length) {
  console.error('DEAD AIR validation failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log('DEAD AIR source validation passed.');
  console.log(`- API ${meta.api_version}; mod ${meta.mod_version}`);
  console.log(`- Parsed ${allJson.length} JSON file(s)`);
  console.log(`- Dialtone difficulties: ${songMeta?.playData?.difficulties?.join(', ') ?? 'metadata unavailable'}`);
  for (const warning of warnings) console.log(`WARNING: ${warning}`);
}
