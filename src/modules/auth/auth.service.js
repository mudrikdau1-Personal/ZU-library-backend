"use strict";

var ApiError = require("../../utils/ApiError");
var hash = require("../../utils/hash");
var jwtUtil = require("../../utils/jwt");
var queries = require("./auth.queries");

async function login(email, password) {
  var admin = await queries.findByEmail(email);
  if (!admin) throw ApiError.unauthorized("Invalid email or password");

  var ok = await hash.comparePassword(password, admin.password_hash);
  if (!ok) throw ApiError.unauthorized("Invalid email or password");

  var settings = admin.settings;
  if (settings && typeof settings === "string") {
    try { settings = JSON.parse(settings); } catch (e) { settings = null; }
  }
  if (!settings) {
    settings = { notifMessages: true, notifBooks: true, notifWeekly: false };
  }

  var publicAdmin = {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
    avatar: admin.avatar || null,
    settings: settings,
    createdAt: admin.created_at
  };

  var token = jwtUtil.sign({
    sub: admin.id,
    email: admin.email,
    role: admin.role,
    tv: admin.token_version
  });

  return { token: token, admin: publicAdmin };
}

async function getById(id) {
  var admin = await queries.findById(id);
  if (!admin) throw ApiError.notFound("Admin not found");

  var settings = admin.settings;
  if (settings && typeof settings === "string") {
    try { settings = JSON.parse(settings); } catch (e) { settings = null; }
  }
  if (!settings) {
    settings = { notifMessages: true, notifBooks: true, notifWeekly: false };
  }

  return {
    id: admin.id,
    email: admin.email,
    name: admin.name,
    role: admin.role,
    avatar: admin.avatar || null,
    settings: settings,
    createdAt: admin.created_at
  };
}

/* ---------- Sign out (this device only) ---------- */

async function logout(adminId) {
  var admin = await queries.findById(adminId);
  if (!admin) throw ApiError.notFound("Admin not found");

  /* Record the timestamp for the audit trail */
  await queries.recordLogout(adminId);

  /* The JWT is stateless — the frontend removes the token from
     localStorage. Nothing else to invalidate on the server side,
     so other devices stay signed in. That's the difference between
     "Sign out" (this device) and "Sign out everywhere" (all devices). */

  return { loggedOut: true };
}

module.exports = { login: login, getById: getById, logout: logout };