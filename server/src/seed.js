import { db } from './db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const schemaPath = path.join(__dirname, 'schema.sql');
const schemaSql = fs.readFileSync(schemaPath, 'utf-8');

function run(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
}

function get(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, function (err, row) {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function all(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, function (err, rows) {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

async function seed() {
  await run('PRAGMA journal_mode = WAL;');
  await run('PRAGMA foreign_keys = ON;');
  await run(schemaSql);

  const row = await get('SELECT COUNT(*) as count FROM vineyards');
  if (row.count > 0) return;

  const samples = [
    { vineyard_name: 'Sunrise Estate', region: 'Napa Valley', country: 'USA', grape_varieties: 'Cabernet Sauvignon, Merlot', year_founded: 1985, acreage: 120, organic: 1, rating: 92, owner: 'A. Reynolds', notes: 'Hillside vineyards' },
    { vineyard_name: 'Chateau des Fleurs', region: 'Bordeaux', country: 'France', grape_varieties: 'Merlot, Cabernet Franc', year_founded: 1890, acreage: 200, organic: 0, rating: 95, owner: 'D. Moreau', notes: 'Gravel soils' },
    { vineyard_name: 'Valle Verde', region: 'Mendoza', country: 'Argentina', grape_varieties: 'Malbec', year_founded: 1970, acreage: 150, organic: 1, rating: 90, owner: 'L. Ortega', notes: 'High altitude' },
    { vineyard_name: 'Colline Toscane', region: 'Tuscany', country: 'Italy', grape_varieties: 'Sangiovese', year_founded: 1920, acreage: 80, organic: 0, rating: 88, owner: 'G. Rinaldi', notes: 'Clay-limestone' }
  ];

  const stmt = db.prepare('INSERT INTO vineyards (vineyard_name, region, country, grape_varieties, year_founded, acreage, organic, rating, owner, notes) VALUES (?,?,?,?,?,?,?,?,?,?)');
  await new Promise((resolve, reject) => {
    db.serialize(() => {
      for (const s of samples) {
        stmt.run([s.vineyard_name, s.region, s.country, s.grape_varieties, s.year_founded, s.acreage, s.organic, s.rating, s.owner, s.notes]);
      }
      stmt.finalize((err) => err ? reject(err) : resolve());
    });
  });
}

seed().then(() => {
  console.log('Seed completed');
  process.exit(0);
}).catch((e) => {
  console.error(e);
  process.exit(1);
});
