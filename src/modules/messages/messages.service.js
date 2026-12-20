"use strict";

var ApiError = require("../../utils/ApiError");
var queries = require("./messages.queries");

/* ---------- Public: save a message ---------- */

async function create(data) {
  var payload = {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    subject: data.subject ? data.subject.trim() : null,
    body: data.message.trim()
  };

  var id = await queries.create(payload);
  var message = await getById(id);

  /* Fire the email notification — best effort.
     If the mailer isn't configured, or sending fails,
     the message is still saved and the request still returns 201. */
  try {
    var mailer = require("../../config/mailer");
    if (mailer && mailer.enabled && mailer.enabled()) {
      mailer.notifyNewMessage({
        name: message.name,
        email: message.email,
        subject: message.subject,
        message: message.message
      }).then(function (result) {
        if (result && result.sent) {
          console.log("[mailer] notification sent to " + result.to);
        } else if (result && result.skipped) {
          console.log("[mailer] skipped: " + result.reason);
        } else if (result && result.sent === false) {
          console.warn("[mailer] failed: " + (result.error || "unknown"));
        }
      }).catch(function (e) {
        console.error("[mailer] unexpected error:", e && e.message ? e.message : e);
      });
    }
  } catch (e) {
    /* Mailer module not installed or errored — log only, do not fail */
    if (e && e.code !== "MODULE_NOT_FOUND") {
      console.error("[mailer] notify failed:", e && e.message ? e.message : e);
    }
  }

  return message;
}

/* ---------- Admin: get by id ---------- */

async function getById(id) {
  var row = await queries.findById(id);
  if (!row) throw ApiError.notFound("Message not found");
  return normalize(row);
}

/* ---------- Admin: list with filters ---------- */

async function list(opts) {
  var page = Math.max(1, parseInt(opts.page, 10) || 1);
  var limit = Math.min(100, Math.max(1, parseInt(opts.limit, 10) || 20));
  var result = await queries.list({
    q: opts.q || "",
    status: opts.status || "",
    sort: opts.sort || "newest",
    page: page,
    limit: limit
  });

  return {
    data: result.rows.map(normalize),
    meta: { page: page, limit: limit, total: result.total }
  };
}

/* ---------- Admin: 4 summary cards ---------- */

async function stats() {
  return await queries.stats();
}

/* ---------- Admin: mark read / unread ---------- */

async function setRead(id, isRead) {
  var existing = await queries.findById(id);
  if (!existing) throw ApiError.notFound("Message not found");
  await queries.setRead(id, isRead);
  return getById(id);
}

/* ---------- Admin: mark all read ---------- */

async function markAllRead() {
  var updated = await queries.markAllRead();
  return { updated: updated };
}

/* ---------- Admin: delete ---------- */

async function remove(id) {
  var existing = await queries.findById(id);
  if (!existing) throw ApiError.notFound("Message not found");
  await queries.remove(id);
  return { deleted: true };
}

/* ---------- Normalize DB row → API shape ---------- */

function normalize(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    subject: row.subject || null,
    message: row.body,
    read: row.is_read === 1 || row.is_read === true,
    readAt: row.read_at || null,
    createdAt: row.created_at
  };
}

module.exports = {
  create: create,
  getById: getById,
  list: list,
  stats: stats,
  setRead: setRead,
  markAllRead: markAllRead,
  remove: remove
};