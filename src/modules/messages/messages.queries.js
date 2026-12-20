"use strict";

var database = require("../../config/database");

module.exports = {
  /* ---------- Public: save a message from the contact form ---------- */
  create: async function (data) {
    var [res] = await database.pool.query(
      "INSERT INTO messages (name, email, subject, body) VALUES (?, ?, ?, ?)",
      [data.name, data.email, data.subject || null, data.body]
    );
    return res.insertId;
  },

  findById: async function (id) {
    var [rows] = await database.pool.query(
      "SELECT * FROM messages WHERE id = ? LIMIT 1",
      [id]
    );
    return rows[0] || null;
  },

  /* ---------- Admin: list with search + filter + sort + pagination ---------- */
  list: async function (opts) {
    var where = [];
    var params = [];

    if (opts.q) {
      var q = "%" + opts.q + "%";
      where.push("(name LIKE ? OR email LIKE ? OR subject LIKE ? OR body LIKE ?)");
      params.push(q, q, q, q);
    }

    if (opts.status === "unread") where.push("is_read = 0");
    else if (opts.status === "read") where.push("is_read = 1");

    var whereSql = where.length ? "WHERE " + where.join(" AND ") : "";

    var sortMap = {
      newest: "created_at DESC",
      oldest: "created_at ASC",
      name: "name ASC"
    };
    var orderBy = sortMap[opts.sort] || sortMap.newest;

    var [countRows] = await database.pool.query(
      "SELECT COUNT(*) AS total FROM messages " + whereSql,
      params
    );
    var total = countRows[0].total;

    var limit = opts.limit;
    var offset = (opts.page - 1) * limit;
    var [rows] = await database.pool.query(
      "SELECT * FROM messages " + whereSql + " ORDER BY " + orderBy + " LIMIT ? OFFSET ?",
      params.concat([limit, offset])
    );

    return { rows: rows, total: total };
  },

  /* ---------- Admin: stats for the 4 summary cards ---------- */
  stats: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "COUNT(*) AS total, " +
      "COALESCE(SUM(is_read = 0), 0) AS unread, " +
      "COALESCE(SUM(is_read = 1), 0) AS read_count, " +
      "COALESCE(SUM(DATE(created_at) = CURDATE()), 0) AS today " +
      "FROM messages"
    );
    return rows[0];
  },

  /* ---------- Admin: mark a single message read or unread ---------- */
  setRead: async function (id, isRead) {
    var [res] = await database.pool.query(
      "UPDATE messages SET is_read = ?, read_at = " +
      (isRead ? "CURRENT_TIMESTAMP" : "NULL") + " WHERE id = ?",
      [isRead ? 1 : 0, id]
    );
    return res.affectedRows;
  },

  /* ---------- Admin: mark all unread messages as read ---------- */
  markAllRead: async function () {
    var [res] = await database.pool.query(
      "UPDATE messages SET is_read = 1, read_at = CURRENT_TIMESTAMP WHERE is_read = 0"
    );
    return res.affectedRows;
  },

  /* ---------- Admin: delete ---------- */
  remove: async function (id) {
    var [res] = await database.pool.query("DELETE FROM messages WHERE id = ?", [id]);
    return res.affectedRows;
  }
};