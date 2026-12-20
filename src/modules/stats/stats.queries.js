"use strict";

var database = require("../../config/database");

module.exports = {
  publicStats: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "(SELECT COUNT(*) FROM books) AS books_catalogued, " +
      "(SELECT COUNT(*) FROM categories) AS total_categories, " +
      "(SELECT COUNT(DISTINCT category_slug) FROM books WHERE category_slug IS NOT NULL) AS subject_areas, " +
      "(SELECT COUNT(*) FROM members) AS members_count, " +
      "(SELECT COUNT(*) FROM members WHERE status = 'active') AS active_members, " +
      "(SELECT COUNT(*) FROM messages) AS messages " +
      ""
    );
    return rows[0];
  }
};