"use strict";

var fs = require("fs");
var path = require("path");
var database = require("../config/database");
var logger = require("../utils/logger");
var env = require("../config/env");

async function ensureMigrationsTable() {
  var sql = "CREATE TABLE IF NOT EXISTS schema_migrations (" +
    "name VARCHAR(200) NOT NULL, " +
    "applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, " +
    "PRIMARY KEY (name)" +
    ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
  await database.pool.query(sql);
}

async function isApplied(name) {
  var [rows] = await database.pool.query(
    "SELECT name FROM schema_migrations WHERE name = ? LIMIT 1",
    [name]
  );
  return rows.length > 0;
}

async function markApplied(name) {
  await database.pool.query(
    "INSERT IGNORE INTO schema_migrations (name) VALUES (?)",
    [name]
  );
}

async function runMigrations() {
  await ensureMigrationsTable();

  var dir = path.join(__dirname, "migrations");
  var files = fs.readdirSync(dir)
    .filter(function (f) { return f.endsWith(".sql") && !f.startsWith("_"); })
    .sort();

  for (var i = 0; i < files.length; i++) {
    var file = files[i];
    if (await isApplied(file)) {
      logger.info("Migration already applied — skipping: " + file);
      continue;
    }
    var full = path.join(dir, file);
    var sql = fs.readFileSync(full, "utf8");
    logger.info("Running migration: " + file);
    var statements = sql.split(/;\s*$/m).map(function (s) { return s.trim(); }).filter(Boolean);
    for (var j = 0; j < statements.length; j++) {
      await database.pool.query(statements[j]);
    }
    await markApplied(file);
  }
  logger.info("All migrations applied.");
}

async function runSeeds() {
  var dir = path.join(__dirname, "seeds");
  if (!fs.existsSync(dir)) return;
  var files = fs.readdirSync(dir)
    .filter(function (f) { return f.endsWith(".js"); })
    .sort();

  for (var i = 0; i < files.length; i++) {
    var file = files[i];
    var full = path.join(dir, file);
    logger.info("Running seed: " + file);
    var mod = require(full);
    if (typeof mod.up === "function") {
      await mod.up();
    }
  }
  logger.info("All seeds applied.");
}

async function main() {
  try {
    logger.info("Connecting to MySQL (" + env.db.host + ":" + env.db.port + "/" + env.db.name + ")…");
    await database.ping();
    logger.info("Connected.");
    await runMigrations();
    await runSeeds();
    logger.info("Database setup complete.");
    process.exit(0);
  } catch (err) {
    logger.error("DB setup failed:", err && err.stack ? err.stack : err);
    process.exit(1);
  }
}

main();