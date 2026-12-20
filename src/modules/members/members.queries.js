"use strict";

var database = require("../../config/database");

module.exports = {
  list: async function (opts) {
    var where = [];
    var params = [];
    if (opts.q) {
      var q = "%" + opts.q + "%";
      where.push("(full_name LIKE ? OR email LIKE ? OR student_id LIKE ?)");
      params.push(q, q, q);
    }
    if (opts.status) {
      where.push("status = ?");
      params.push(opts.status);
    }
    var whereSql = where.length ? "WHERE " + where.join(" AND ") : "";

    var [countRows] = await database.pool.query(
      "SELECT COUNT(*) AS total FROM members " + whereSql,
      params
    );
    var total = countRows[0].total;

    var limit = opts.limit;
    var offset = (opts.page - 1) * limit;
    var [rows] = await database.pool.query(
      "SELECT * FROM members " + whereSql + " ORDER BY created_at DESC LIMIT ? OFFSET ?",
      params.concat([limit, offset])
    );
    return { rows: rows, total: total };
  },

  findById: async function (id) {
    var [rows] = await database.pool.query("SELECT * FROM members WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  },

  nextCode: async function () {
    var [rows] = await database.pool.query(
      "SELECT code FROM members WHERE code LIKE 'MB-%' ORDER BY code DESC LIMIT 1"
    );
    if (!rows.length) return "MB-0001";
    var n = parseInt(rows[0].code.replace("MB-", ""), 10) || 0;
    return "MB-" + String(n + 1).padStart(4, "0");
  },

  create: async function (data) {
    var [res] = await database.pool.query(
      "INSERT INTO members (code, full_name, email, phone, department, year_of_study, student_id, status) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [data.code, data.full_name, data.email, data.phone, data.department, data.year_of_study, data.student_id, data.status || "active"]
    );
    return res.insertId;
  },

  update: async function (id, data) {
    var fields = [];
    var params = [];
    ["full_name","email","phone","department","year_of_study","student_id","status"].forEach(function (col) {
      if (data[col] !== undefined) { fields.push(col + " = ?"); params.push(data[col]); }
    });
    if (!fields.length) return 0;
    params.push(id);
    var [res] = await database.pool.query(
      "UPDATE members SET " + fields.join(", ") + " WHERE id = ?",
      params
    );
    return res.affectedRows;
  },

  remove: async function (id) {
    var [res] = await database.pool.query("DELETE FROM members WHERE id = ?", [id]);
    return res.affectedRows;
  }
};