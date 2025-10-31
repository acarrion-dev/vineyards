import express from 'express';
import cors from 'cors';
import { db } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());
const PORT = process.env.PORT || 4000;

app.get('/api/v1/vineyards', (req, res) => {
  const {
    q,
    region,
    country,
    organic,
    ratingMin,
    ratingMax,
    acreageMin,
    acreageMax,
    yearMin,
    yearMax,
    sortBy = 'vineyard_name',
    sortDir = 'asc',
    page = '1',
    pageSize = '20'
  } = req.query;

  const where = [];
  const params = [];

  if (q) {
    where.push('(vineyard_name LIKE ? OR region LIKE ? OR country LIKE ? OR grape_varieties LIKE ? OR notes LIKE ?)');
    const like = `%${q}%`;
    params.push(like, like, like, like, like);
  }
  if (region) { where.push('region LIKE ?'); params.push(`%${region}%`); }
  if (country) { where.push('country LIKE ?'); params.push(`%${country}%`); }
  if (organic === 'true' || organic === 'false') { where.push('organic = ?'); params.push(organic === 'true' ? 1 : 0); }
  if (ratingMin) { where.push('rating >= ?'); params.push(Number(ratingMin)); }
  if (ratingMax) { where.push('rating <= ?'); params.push(Number(ratingMax)); }
  if (acreageMin) { where.push('acreage >= ?'); params.push(Number(acreageMin)); }
  if (acreageMax) { where.push('acreage <= ?'); params.push(Number(acreageMax)); }
  if (yearMin) { where.push('year_founded >= ?'); params.push(Number(yearMin)); }
  if (yearMax) { where.push('year_founded <= ?'); params.push(Number(yearMax)); }

  const validSort = new Set(['vineyard_name','rating','region','country','acreage','year_founded']);
  const orderCol = validSort.has(sortBy) ? sortBy : 'vineyard_name';
  const orderDir = (String(sortDir).toLowerCase() === 'desc') ? 'DESC' : 'ASC';

  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const size = Math.min(100, Math.max(1, parseInt(pageSize, 10) || 20));
  const offset = (pageNum - 1) * size;

  const whereSql = where.length ? 'WHERE ' + where.join(' AND ') : '';
  const sql = `SELECT * FROM vineyards ${whereSql} ORDER BY ${orderCol} ${orderDir} LIMIT ? OFFSET ?`;
  const countSql = `SELECT COUNT(*) as count FROM vineyards ${whereSql}`;
  const countParams = [...params];

  db.get(countSql, countParams, (err, countRow) => {
    if (err) return res.status(500).json({ error: 'count_failed' });
    db.all(sql, [...params, size, offset], (err2, rows) => {
      if (err2) return res.status(500).json({ error: 'query_failed' });
      res.json({
        data: rows,
        page: pageNum,
        pageSize: size,
        total: countRow.count,
        totalPages: Math.ceil(countRow.count / size)
      });
    });
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
