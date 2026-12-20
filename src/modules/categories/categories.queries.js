"use strict";

var database = require("../../config/database");

module.exports = {
  /* List all categories with the count of books in each */
  listWithCounts: async function () {
    var [rows] = await database.pool.query(
      "SELECT c.id, c.slug, c.label_en, c.label_sw, c.icon, " +
      "COUNT(b.id) AS book_count " +
      "FROM categories c " +
      "LEFT JOIN books b ON b.category_slug = c.slug " +
      "GROUP BY c.id, c.slug, c.label_en, c.label_sw, c.icon " +
      "ORDER BY book_count DESC, c.label_en ASC"
    );
    return rows;
  },

  findBySlug: async function (slug) {
    var [rows] = await database.pool.query(
      "SELECT id, slug, label_en, label_sw, icon FROM categories WHERE slug = ? LIMIT 1",
      [slug]
    );
    return rows[0] || null;
  }
};