"use strict";

var ApiError = require("../../utils/ApiError");
var hash = require("../../utils/hash");
var queries = require("./settings.queries");

/* ---------- Profile ---------- */

async function getProfile(adminId) {
  var admin = await queries.findAdminById(adminId);
  if (!admin) throw ApiError.notFound("Admin not found");

  var settings = admin.settings;
  if (settings && typeof settings === "string") {
    try { settings = JSON.parse(settings); } catch (e) { settings = null; }
  }
  if (!settings) settings = { notifMessages: true, notifBooks: true, notifWeekly: false };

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

async function updateProfile(adminId, data) {
  var fields = {};
  if (typeof data.name === "string") {
    if (!data.name.trim()) throw ApiError.badRequest("Name cannot be empty");
    fields.name = data.name.trim();
  }
  if (data.avatar !== undefined) {
    /* Allow null or "" (meaning "remove") or a base64/data URL */
    if (data.avatar === null || data.avatar === "") fields.avatar = null;
    else if (typeof data.avatar === "string") fields.avatar = data.avatar;
    else throw ApiError.badRequest("Invalid avatar value");
  }

  if (!Object.keys(fields).length) {
    throw ApiError.badRequest("No fields to update");
  }

  await queries.updateProfile(adminId, fields);
  return getProfile(adminId);
}

/* ---------- Password ---------- */

async function changePassword(adminId, currentPassword, newPassword, confirmPassword) {
  if (newPassword.length < 8) {
    throw ApiError.badRequest("New password must be at least 8 characters");
  }
  if (newPassword !== confirmPassword) {
    throw ApiError.badRequest("Passwords do not match");
  }

  var admin = await queries.findAdminById(adminId);
  if (!admin) throw ApiError.notFound("Admin not found");

  var emailRow = await queries.findAdminByEmail(admin.email);
  if (!emailRow) throw ApiError.notFound("Admin not found");

  var ok = await hash.comparePassword(currentPassword, emailRow.password_hash);
  if (!ok) throw ApiError.badRequest("Current password is incorrect");

  var newHash = await hash.hashPassword(newPassword);
  await queries.updatePassword(adminId, newHash);

  /* Bump token version — all existing tokens become invalid */
  await queries.bumpTokenVersion(adminId);

  return { changed: true };
}

/* ---------- Notifications ---------- */

async function updateSettings(adminId, patch) {
  var admin = await queries.findAdminById(adminId);
  if (!admin) throw ApiError.notFound("Admin not found");

  var current = admin.settings;
  if (current && typeof current === "string") {
    try { current = JSON.parse(current); } catch (e) { current = null; }
  }
  if (!current) current = { notifMessages: true, notifBooks: true, notifWeekly: false };

  if (typeof patch.notifMessages === "boolean") current.notifMessages = patch.notifMessages;
  if (typeof patch.notifBooks === "boolean") current.notifBooks = patch.notifBooks;
  if (typeof patch.notifWeekly === "boolean") current.notifWeekly = patch.notifWeekly;

  await queries.updateSettings(adminId, current);
  return current;
}

/* ---------- Danger zone ---------- */

async function resetAccount(adminId) {
  await queries.resetContent();
  return { reset: true };
}

async function signOutEverywhere(adminId) {
  await queries.bumpTokenVersion(adminId);
  return { signedOut: true };
}

module.exports = {
  getProfile: getProfile,
  updateProfile: updateProfile,
  changePassword: changePassword,
  updateSettings: updateSettings,
  resetAccount: resetAccount,
  signOutEverywhere: signOutEverywhere
};