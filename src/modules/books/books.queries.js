"use strict";

var database = require("../../config/database");

module.exports = {
  /* ---------- List with search + filter + sort + pagination ---------- */
  list: async function (opts) {
    var where = [];
    var params = [];

    if (opts.q) {
      var q = "%" + opts.q + "%";
      where.push(
        "(b.title LIKE ? OR b.author LIKE ? OR b.isbn LIKE ? OR b.publisher LIKE ? " +
        "OR b.year LIKE ? OR b.pages LIKE ? OR b.edition LIKE ? OR b.editor LIKE ? " +
        "OR b.language LIKE ? OR b.summary LIKE ?)"
      );
      params.push(q, q, q, q, q, q, q, q, q, q);
    }

    if (opts.category) {
      where.push("b.category_slug = ?");
      params.push(opts.category);
    }

    if (opts.availability === "available") {
      where.push("b.available_copies > 0");
    } else if (opts.availability === "loan") {
      where.push("b.available_copies = 0");
    }

    var whereSql = where.length ? "WHERE " + where.join(" AND ") : "";

    var sortMap = {
      recent: "b.created_at DESC",
      title: "b.title ASC",
      author: "b.author ASC",
      year: "b.year DESC"
    };
    var orderBy = sortMap[opts.sort] || sortMap.recent;

    var [countRows] = await database.pool.query(
      "SELECT COUNT(*) AS total FROM books b " + whereSql,
      params
    );
    var total = countRows[0].total;

    var limit = opts.limit;
    var offset = (opts.page - 1) * limit;
    var [rows] = await database.pool.query(
      "SELECT b.*, c.label_en AS category_label " +
      "FROM books b LEFT JOIN categories c ON c.slug = b.category_slug " +
      whereSql + " ORDER BY " + orderBy + " LIMIT ? OFFSET ?",
      params.concat([limit, offset])
    );

    return { rows: rows, total: total };
  },

  findById: async function (id) {
    var [rows] = await database.pool.query(
      "SELECT b.*, c.label_en AS category_label " +
      "FROM books b LEFT JOIN categories c ON c.slug = b.category_slug " +
      "WHERE b.id = ? LIMIT 1",
      [id]
    );
    return rows[0] || null;
  },

  findByCode: async function (code) {
    var [rows] = await database.pool.query("SELECT * FROM books WHERE code = ? LIMIT 1", [code]);
    return rows[0] || null;
  },

  nextCode: async function () {
    var [rows] = await database.pool.query(
      "SELECT code FROM books WHERE code LIKE 'BK-%' ORDER BY code DESC LIMIT 1"
    );
    if (!rows.length) return "BK-001";
    var last = rows[0].code;
    var n = parseInt(last.replace("BK-", ""), 10) || 0;
    return "BK-" + String(n + 1).padStart(3, "0");
  },

  create: async function (data) {
    var [result] = await database.pool.query(
      "INSERT INTO books (code, title, author, category_slug, publisher, year, isbn, pages, edition, editor, language, total_copies, available_copies, summary, keywords, subjects, cover, file_url, file_public_id) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        data.code, data.title, data.author, data.category_slug || null,
        data.publisher || null, data.year || null, data.isbn || null,
        data.pages || null, data.edition || null, data.editor || null,
        data.language || "English", data.total_copies, data.available_copies,
        data.summary || null,
        JSON.stringify(data.keywords || []),
        JSON.stringify(data.subjects || []),
        data.cover || null, data.file_url || null, data.file_public_id || null
      ]
    );
    return result.insertId;
  },

  update: async function (id, data) {
    var fields = [];
    var params = [];

    var add = function (col, val) {
      if (val !== undefined) { fields.push(col + " = ?"); params.push(val); }
    };

    add("title", data.title);
    add("author", data.author);
    add("category_slug", data.category_slug);
    add("publisher", data.publisher);
    add("year", data.year);
    add("isbn", data.isbn);
    add("pages", data.pages);
    add("edition", data.edition);
    add("editor", data.editor);
    add("language", data.language);
    add("total_copies", data.total_copies);
    add("available_copies", data.available_copies);
    add("summary", data.summary);
    if (data.keywords !== undefined) { fields.push("keywords = ?"); params.push(JSON.stringify(data.keywords)); }
    if (data.subjects !== undefined) { fields.push("subjects = ?"); params.push(JSON.stringify(data.subjects)); }
    add("cover", data.cover);
    add("file_url", data.file_url);
    add("file_public_id", data.file_public_id);

    if (!fields.length) return 0;

    params.push(id);
    var [res] = await database.pool.query(
      "UPDATE books SET " + fields.join(", ") + " WHERE id = ?",
      params
    );
    return res.affectedRows;
  },

  remove: async function (id) {
    var [res] = await database.pool.query("DELETE FROM books WHERE id = ?", [id]);
    return res.affectedRows;
  },

  stats: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "COUNT(*) AS total_titles, " +
      "COALESCE(SUM(total_copies), 0) AS total_copies, " +
      "COALESCE(SUM(available_copies), 0) AS available_now, " +
      "(SELECT COUNT(*) FROM categories) AS total_categories " +
      "FROM books"
    );
    return rows[0];
  }
};