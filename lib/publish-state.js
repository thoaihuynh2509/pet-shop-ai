import fs from "fs";
import path from "path";

const STATE_PATH = path.join(process.cwd(), "execution", "publish-state.json");

function ensureStateFile() {
  if (!fs.existsSync(STATE_PATH)) {
    fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
    fs.writeFileSync(STATE_PATH, JSON.stringify({ items: {} }, null, 2), "utf8");
  }
}

function readState() {
  ensureStateFile();
  return JSON.parse(fs.readFileSync(STATE_PATH, "utf8"));
}

function writeState(state) {
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2), "utf8");
}

export function getPublishStatus(urlPath) {
  const state = readState();
  return state.items[urlPath] || "draft";
}

export function listPublishState() {
  const state = readState();
  return state.items || {};
}

export function setPublishStatus(urlPath, status) {
  const state = readState();
  state.items[urlPath] = status;
  writeState(state);
  return status;
}
