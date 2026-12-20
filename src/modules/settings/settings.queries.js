"use strict";

var database = require("../../config/database");

module.exports = {
  findAdminById: async function (id) {
    var [rows] = await database.pool.query(
      "SELECT id, email, name, role, avatar, settings, token_version, created_at FROM admins WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] || null;
  },

  findAdminByEmail: async function (email) {
    var [rows] = await database.pool.query(
      "SELECT id, email, password_hash, name, role, avatar, settings, token_version FROM admins WHERE email = ? LIMIT 1",
      [email]
    );
    return rows[0] || null;
  },

  updateProfile: async function (id, fields) {
    var parts = [];
    var params = [];
    if (typeof fields.name === "string" && fields.name.trim().length) {
      parts.push("name = ?");
      params.push(fields.name.trim());
    }
    if (fields.avatar !== undefined) {
      parts.push("avatar = ?");
      params.push(fields.avatar);
    }
    if (!parts.length) return 0;
    params.push(id);
    var [res] = await database.pool.query(
      "UPDATE admins SET " + parts.join(", ") + " WHERE id = ?",
      params
    );
    return res.affectedRows;
  },

  updatePassword: async function (id, passwordHash) {
    var [res] = await database.pool.query(
      "UPDATE admins SET password_hash = ? WHERE id = ?",
      [passwordHash, id]
    );
    return res.affectedRows;
  },

  updateSettings: async function (id, settings) {
    var [res] = await database.pool.query(
      "UPDATE admins SET settings = ? WHERE id = ?",
      [JSON.stringify(settings), id]
    );
    return res.affectedRows;
  },

  bumpTokenVersion: async function (id) {
    await database.pool.query(
      "UPDATE admins SET token_version = token_version + 1 WHERE id = ?",
      [id]
    );
  },

  resetContent: async function () {
    await database.pool.query("DELETE FROM books");
    await database.pool.query("DELETE FROM messages");
  }
};