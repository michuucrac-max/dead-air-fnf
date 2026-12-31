import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function error(message) {
  errors.push(message);
}

async function readJson(filePath, label) {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw);
  } catch (cause) {
    error(`${label}: ${cause.message}`);
    return null;
  }
}

async function findJsonFiles(directory) {
  const found = [];

  async function walk(current) {
    let entries;
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch (cause) {
      if (cause.code === "ENOENT") return;
      error(`Cannot read ${path.relative(root, current)}: ${cause.message}`);
      return;
    }

    for (const entry of entries) {
      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".json")) {
        found.push(fullPath);
      }
    }
  }

  await walk(directory);
  return found;
}

const metadataPath = path.join(root, "_polymod_meta.json");
const metadata = await readJson(metadataPath, "_polymod_meta.json");

if (metadata && typeof metadata === "object" && !Array.isArray(metadata)) {
  if (typeof metadata.title !== "string" || !metadata.title.trim()) {
    error('Metadata field "title" must be a non-empty string.');
  }
  if (typeof metadata.description !== "string" || !metadata.description.trim()) {
    error('Metadata field "description" must be a non-empty string.');
  }
  if (metadata.api_version !== "0.8.0") {
    error('Metadata "api_version" must stay at "0.8.0" for the official FNF 0.8.x API range.');
  }
  if (
    typeof metadata.mod_version !== "string" ||
    !/^[0-9]+[.][0-9]+[.][0-9]+(?:-[0-9A-Za-z.-]+)?(?:[+][0-9A-Za-z.-]+)?$/.test(metadata.mod_version)
  ) {
    error('Metadata "mod_version" must be a valid SemVer version.');
  }
} else if (metadata !== null) {
  error('Metadata root must be a JSON object.');
}

const dataDir = path.join(root, "data");
const jsonFiles = await findJsonFiles(dataDir);

for (const filePath of jsonFiles) {
  await readJson(filePath, path.relative(root, filePath));
}

const levelsDir = path.join(root, "data", "levels");
const levelFiles = jsonFiles.filter((filePath) => path.dirname(filePath) === levelsDir);

if (errors.length > 0) {
  console.error("DEAD AIR validation failed:");
  for (const message of errors) console.error(`- ${message}`);
  process.exitCode = 1;
} else {
  console.log("DEAD AIR metadata and JSON files are valid.");
  console.log(`Parsed ${jsonFiles.length} JSON file(s) under data/.`);
  if (levelFiles.length === 0) {
    console.log("No Story Mode levels yet; the mod shell is ready, but no custom song is playable yet.");
  }
}
