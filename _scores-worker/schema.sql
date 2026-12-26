-- Score store for the nazare.io games. One row per player per game. Rows are never deleted.
CREATE TABLE IF NOT EXISTS scores (
  game TEXT NOT NULL,
  pid  TEXT NOT NULL,          -- the browser id, or 'n:' + name for rows from before ids existed
  n    TEXT NOT NULL,          -- player name
  s    INTEGER NOT NULL,       -- best score
  d    INTEGER NOT NULL,       -- time of that run, ms
  u    TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (game, pid)
);
CREATE INDEX IF NOT EXISTS scores_top ON scores (game, s DESC, d ASC);
-- Post counter per sender and 10-minute window. The sender is stored as a hash only.
CREATE TABLE IF NOT EXISTS hits (
  k TEXT NOT NULL,
  w INTEGER NOT NULL,
  c INTEGER NOT NULL,
  PRIMARY KEY (k, w)
);
