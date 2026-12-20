"use strict";

var database = require("../../config/database");

module.exports = {
  findBookById: async function (id) {
    var [rows] = await database.pool.query(
      "SELECT b.*, c.label_en AS category_label " +
      "FROM books b LEFT JOIN categories c ON c.slug = b.category_slug " +
      "WHERE b.id = ? LIMIT 1",
      [id]
    );
    return rows[0] || null;
  }
};