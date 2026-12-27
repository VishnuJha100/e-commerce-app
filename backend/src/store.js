import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createInitialStore } from './seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '..', 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

let memoryStore = null;

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadStore() {
  if (memoryStore) return memoryStore;
  ensureDir();

  if (fs.existsSync(STORE_PATH)) {
    try {
      const raw = fs.readFileSync(STORE_PATH, 'utf-8');
      memoryStore = JSON.parse(raw);
      return memoryStore;
    } catch {
      // If store file is unreadable/corrupt, re-seed cleanly
    }
  }

  memoryStore = createInitialStore();
  saveStore();
  return memoryStore;
}

export function saveStore() {
  if (!memoryStore) return;
  ensureDir();
  const tempPath = `${STORE_PATH}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(memoryStore, null, 2), 'utf-8');
  fs.renameSync(tempPath, STORE_PATH);
}
