"use strict";

var database = require("../../config/database");
var logger = require("../../utils/logger");

var BOOKS = [
  {
    code: "BK-001",
    title: "Photosynthesis: A Comprehensive Study",
    author: "Dr. Fatma Ali",
    category_slug: "natural-sciences",
    publisher: "Oxford University Press",
    year: 2019,
    isbn: "978-0198821234",
    pages: 240,
    edition: "2nd",
    editor: "A. Suleiman",
    language: "English",
    total_copies: 3,
    available_copies: 2,
    summary: "A concise introduction to the principles of photosynthesis in plants.",
    keywords: ["photosynthesis", "plants", "biology"],
    subjects: ["Botany", "Plant Science"]
  },
  {
    code: "BK-002",
    title: "Principles of Contract Law",
    author: "Prof. Hassan Mwinyi",
    category_slug: "law",
    publisher: "Cambridge University Press",
    year: 2021,
    isbn: "978-1108471234",
    pages: 420,
    edition: "3rd",
    editor: "J. Mwinyi",
    language: "English",
    total_copies: 5,
    available_copies: 3,
    summary: "A comprehensive guide to contract law in common-law jurisdictions.",
    keywords: ["contract", "law", "obligations"],
    subjects: ["Law", "Commercial Law"]
  }
  /* … extend to 54 books … */
];

async function up() {
  var pool = database.pool;

  /* Skip if books already exist */
  var [countRows] = await pool.query("SELECT COUNT(*) AS n FROM books");
  if (countRows[0].n > 0) {
    logger.info("Books already seeded (" + countRows[0].n + ") — skipping.");
    return;
  }

  for (var i = 0; i < BOOKS.length; i++) {
    var b = BOOKS[i];
    await pool.query(
      "INSERT INTO books (code, title, author, category_slug, publisher, year, isbn, pages, edition, editor, language, total_copies, available_copies, summary, keywords, subjects) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        b.code, b.title, b.author, b.category_slug, b.publisher, b.year,
        b.isbn, b.pages, b.edition, b.editor, b.language,
        b.total_copies, b.available_copies, b.summary,
        JSON.stringify(b.keywords), JSON.stringify(b.subjects)
      ]
    );
  }
  logger.info("Seeded " + BOOKS.length + " books.");
}

module.exports = { up: up };