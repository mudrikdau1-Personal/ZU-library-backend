"use strict";

var ApiError = require("../utils/ApiError");
var jwtUtil = require("../utils/jwt");
var database = require("../config/database");

/**
 * requireAuth — expects "Authorization: Bearer <token>"
 * Attaches req.admin = { id, email, name, role, avatar, token_version, settings }
 */
async function requireAuth(req, res, next) {
  try {
    var header = req.headers.authorization || "";
    var parts = header.split(" ");
    if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") {
      throw ApiError.unauthorized("Missing or invalid Authorization header");
    }

    var payload;
    try {
      payload = jwtUtil.verify(parts[1]);
    } catch (e) {
      throw ApiError.unauthorized("Invalid or expired token");
    }

    var [rows] = await database.pool.query(
      "SELECT id, email, name, role, avatar, settings, token_version FROM admins WHERE id = ? LIMIT 1",
      [payload.sub]
    );
    if (!rows.length) throw ApiError.unauthorized("Account no longer exists");

    var admin = rows[0];

    /* Token version check — implements "sign out everywhere" */
    if ((payload.tv || 0) !== admin.token_version) {
      throw ApiError.unauthorized("Session has been invalidated");
    }

    /* Normalise settings JSON */
    if (admin.settings && typeof admin.settings === "string") {
      try { admin.settings = JSON.parse(admin.settings); } catch (e) { admin.settings = null; }
    }

    req.admin = admin;
    next();
  } catch (err) {
    next(err);
  }
}

function requireRole(role) {
  return function (req, res, next) {
    if (!req.admin || req.admin.role !== role) {
      return next(ApiError.forbidden("You do not have permission"));
    }
    next();
  };
}

module.exports = { requireAuth: requireAuth, requireRole: requireRole };