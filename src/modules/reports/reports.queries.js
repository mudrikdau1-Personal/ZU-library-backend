"use strict";

var database = require("../../config/database");

module.exports = {
  /* ---------- 4 summary cards ---------- */

  summaryCards: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "(SELECT COUNT(*) FROM books) AS book_titles, " +
      "(SELECT COALESCE(SUM(total_copies), 0) FROM books) AS book_copies, " +
      "(SELECT COUNT(*) FROM categories) AS categories, " +
      "(SELECT COUNT(*) FROM messages WHERE YEAR(created_at) = YEAR(CURDATE()) AND MONTH(created_at) = MONTH(CURDATE())) AS messages_this_month"
    );
    return rows[0];
  },

  /* ---------- Chart 1: Books by category ---------- */

  booksByCategory: async function () {
    var [rows] = await database.pool.query(
      "SELECT c.slug, c.label_en AS label, COUNT(b.id) AS count " +
      "FROM categories c " +
      "LEFT JOIN books b ON b.category_slug = c.slug " +
      "GROUP BY c.slug, c.label_en " +
      "ORDER BY count DESC, c.label_en ASC"
    );
    return rows;
  },

  /* ---------- Chart 2: Availability (copies) ---------- */

  availability: async function () {
    var [rows] = await database.pool.query(
      "SELECT " +
      "COALESCE(SUM(total_copies), 0) AS total_copies, " +
      "COALESCE(SUM(available_copies), 0) AS available_copies " +
      "FROM books"
    );
    var row = rows[0];
    var total = Number(row.total_copies);
    var available = Number(row.available_copies);
    var onLoan = total - available;
    var percent = total > 0 ? Math.round((available / total) * 100) : 0;
    return {
      total_copies: total,
      available_copies: available,
      on_loan_copies: onLoan,
      available_percent: percent
    };
  },

  /* ---------- Chart 3: Books added over time (last 12 months) ---------- */

  booksOverTime: async function () {
    /* Build the 12-month window in JS — then query counts */
    var now = new Date();
    var months = [];
    for (var i = 11; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      months.push({
        year: d.getFullYear(),
        month: d.getMonth() + 1,
        label: d.toLocaleString("en-GB", { month: "short" })
      });
    }

    var firstYear = months[0].year;
    var firstMonth = months[0].month;

    var [rows] = await database.pool.query(
      "SELECT YEAR(created_at) AS year, MONTH(created_at) AS month, COUNT(*) AS count " +
      "FROM books " +
      "WHERE created_at >= ? " +
      "GROUP BY YEAR(created_at), MONTH(created_at)",
      [months[0].year + "-" + String(months[0].month).padStart(2, "0") + "-01"]
    );

    var map = {};
    rows.forEach(function (r) { map[r.year + "-" + r.month] = Number(r.count); });

    return months.map(function (m) {
      return {
        year: m.year,
        month: m.month,
        label: m.label,
        count: map[m.year + "-" + m.month] || 0
      };
    });
  },

  /* ---------- Chart 4: Recent activity ---------- */

  recentActivity: async function (limit) {
    limit = limit || 8;

    /* Books recently added */
    var [books] = await database.pool.query(
      "SELECT id, title, author, created_at FROM books ORDER BY created_at DESC LIMIT ?",
      [limit]
    );

    /* Messages recently received */
    var [messages] = await database.pool.query(
      "SELECT id, name, subject, created_at FROM messages ORDER BY created_at DESC LIMIT ?",
      [limit]
    );

    var events = [];
    books.forEach(function (b) {
      events.push({
        type: "book",
        id: b.id,
        title: b.title,
        meta: b.author,
        date: b.created_at
      });
    });
    messages.forEach(function (m) {
      events.push({
        type: "message",
        id: m.id,
        title: m.subject || "(No subject)",
        meta: m.name,
        date: m.created_at
      });
    });

    events.sort(function (a, b) { return new Date(b.date) - new Date(a.date); });
    return events.slice(0, limit);
  }
};