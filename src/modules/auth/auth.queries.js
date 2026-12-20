"use strict";

var database = require("../../config/database");

module.exports = {
  findByEmail: async function (email) {
    var [rows] = await database.pool.query(
      "SELECT id, email, password_hash, name, role, avatar, settings, token_version, last_logout_at, created_at FROM admins WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  },

  findById: async function (id) {
    var [rows] = await database.pool.query(
      "SELECT id, email, name, role, avatar, settings, token_version, last_logout_at, created_at FROM admins WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] || null;
  },

  updateProfile: async function (id, fields) {
    /* fields = { name?, avatar? } */
    var parts = [];
    var params = [];
    if (typeof fields.name === "string") { parts.push("name = ?"); params.push(fields.name); }
    if (fields.avatar !== undefined) { parts.push("avatar = ?"); params.push(fields.avatar); }
    if (!parts.length) return;

    params.push(id);
    await database.pool.query(
      "UPDATE admins SET " + parts.join(", ") + " WHERE id = ?",
      params
    );
  },

  updatePassword: async function (id, passwordHash) {
    await database.pool.query(
      "UPDATE admins SET password_hash = ? WHERE id = ?",
      [passwordHash, id]
    );
  },

  updateSettings: async function (id, settings) {
    await database.pool.query(
      "UPDATE admins SET settings = ? WHERE id = ?",
      [JSON.stringify(settings), id]
    );
  },

  bumpTokenVersion: async function (id) {
    await database.pool.query(
      "UPDATE admins SET token_version = token_version + 1 WHERE id = ?",
      [id]
    );
  },

  recordLogout: async function (id) {
    await database.pool.query(
      "UPDATE admins SET last_logout_at = CURRENT_TIMESTAMP WHERE id = ?",
      [id]
    );
  },

  /* Danger zone */
  resetContent: async function () {
    await database.pool.query("DELETE FROM books");
    await database.pool.query("DELETE FROM messages");
  }
};