"use strict";

var mysql = require("mysql2/promise");
var env = require("./env");
var logger = require("../utils/logger");

/**
 * A single pool shared across the whole app.
 * `pool.execute` uses prepared statements → safer, faster.
 */
var pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.name,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  charset: "utf8mb4_general_ci",
  timezone: "Z"
});

/**
 * Quick health check — used on boot.
 */
async function ping() {
  var conn = await pool.getConnection();
  try {
    await conn.query("SELECT 1");
    return true;
  } finally {
    conn.release();
  }
}

/**
 * Gracefully close the pool (used by server.js on shutdown).
 */
async function close() {
  await pool.end();
  logger.info("MySQL pool closed.");
}

module.exports = { pool, ping, close };