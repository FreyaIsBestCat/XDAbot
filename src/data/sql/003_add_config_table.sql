CREATE TABLE IF NOT EXISTS config (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  description TEXT, 
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT OR REPLACE INTO config (key, value, description) VALUES 
  ('global_memory_reset', '1970-01-01T00:00:00.000Z', 'Bot memory will be fetched after this date.');