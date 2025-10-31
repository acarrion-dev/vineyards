CREATE TABLE IF NOT EXISTS vineyards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  vineyard_name TEXT NOT NULL,
  region TEXT,
  country TEXT,
  grape_varieties TEXT,
  year_founded INTEGER,
  acreage INTEGER,
  organic INTEGER DEFAULT 0,
  rating INTEGER,
  owner TEXT,
  notes TEXT
);

CREATE INDEX IF NOT EXISTS idx_vineyards_name ON vineyards(vineyard_name);
CREATE INDEX IF NOT EXISTS idx_vineyards_region ON vineyards(region);
CREATE INDEX IF NOT EXISTS idx_vineyards_country ON vineyards(country);
CREATE INDEX IF NOT EXISTS idx_vineyards_rating ON vineyards(rating);
