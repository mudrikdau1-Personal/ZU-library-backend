"use strict";

var bcrypt = require("bcryptjs");
var database = require("../../config/database");
var logger = require("../../utils/logger");

var ADMIN_EMAIL = "mudrikdau1@gmail.com";
var ADMIN_PASSWORD = "library@2026";
var ADMIN_NAME = "Library Admin";

var DEFAULT_SETTINGS = {
  notifMessages: true,
  notifBooks: true,
  notifWeekly: false
};

async function up() {
  var pool = database.pool;

  var [rows] = await pool.query(
    "SELECT id FROM admins WHERE email = ? LIMIT 1",
    [ADMIN_EMAIL]
  );
  if (rows.length > 0) {
    logger.info("Admin already exists — skipping seed.");
    return;
  }

  var hash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  await pool.query(
    "INSERT INTO admins (email, password_hash, name, role, settings) VALUES (?, ?, ?, ?, ?)",
    [ADMIN_EMAIL, hash, ADMIN_NAME, "admin", JSON.stringify(DEFAULT_SETTINGS)]
  );

  logger.info("Seeded admin: " + ADMIN_EMAIL);
}

module.exports = { up };