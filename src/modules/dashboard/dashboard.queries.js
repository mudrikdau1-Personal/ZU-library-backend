"use strict";

var database = require("../../config/database");

module.exports = {
  /* ---------- The 4 summary card counts ---------- */

  summaryCards: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "(SELECT COUNT(*) FROM books) AS books_catalogued, " +
      "(SELECT COUNT(*) FROM categories) AS total_categories, " +
      "(SELECT COUNT(*) FROM messages) AS messages " +
      ""
    );
    return rows[0];
  }
};