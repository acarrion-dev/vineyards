import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
const dbPath = process.env.DB_PATH || path.join(dataDir, 'vineyards.sqlite');

if (process.env.DB_PATH) {
  const customDir = path.dirname(process.env.DB_PATH);
  if (!fs.existsSync(customDir)) fs.mkdirSync(customDir, { recursive: true });
}

sqlite3.verbose();
export const db = new sqlite3.Database(dbPath);
