"use strict";

var ApiError = require("../../utils/ApiError");
var queries = require("./books.queries");

function parseList(value) {
  if (Array.isArray(value)) {
    return value
      .filter(function (s) {
        return typeof s === "string" && s.trim();
      })
      .map(function (s) {
        return s.trim();
      });
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
  }

  return [];
}

/* ---------- LIST ---------- */

async function list(opts) {
  var page = Math.max(1, parseInt(opts.page, 10) || 1);
  var limit = Math.min(100, Math.max(1, parseInt(opts.limit, 10) || 20));

  var result = await queries.list({
    q: opts.q || "",
    category: opts.category || "",
    availability: opts.availability || "",
    sort: opts.sort || "recent",
    page: page,
    limit: limit
  });

  return {
    data: result.rows.map(normalizeBook),
    meta: {
      page: page,
      limit: limit,
      total: result.total
    }
  };
}

/* ---------- GET BY ID ---------- */

async function getById(id) {
  var book = await queries.findById(id);

  if (!book) {
    throw ApiError.notFound("Book not found");
  }

  return normalizeBook(book);
}

/* ---------- NORMALIZE ---------- */

function normalizeBook(row) {
  var keywords = row.keywords;
  var subjects = row.subjects;

  if (typeof keywords === "string") {
    try {
      keywords = JSON.parse(keywords);
    } catch (e) {
      keywords = [];
    }
  }

  if (typeof subjects === "string") {
    try {
      subjects = JSON.parse(subjects);
    } catch (e) {
      subjects = [];
    }
  }

  return {
    id: row.id,
    code: row.code,
    title: row.title,
    author: row.author,
    category: row.category_slug,
    categoryLabel: row.category_label || null,
    publisher: row.publisher,
    year: row.year,
    isbn: row.isbn,
    pages: row.pages,
    edition: row.edition,
    editor: row.editor,
    language: row.language,
    totalCopies: row.total_copies,
    availableCopies: row.available_copies,
    summary: row.summary,
    keywords: keywords || [],
    subjects: subjects || [],
    cover: row.cover || null,
    fileUrl: row.file_url || null,
    filePublicId: row.file_public_id || null,
    createdAt: row.created_at
  };
}

/* ---------- CREATE ---------- */

async function create(data, files) {
  // Multipart form values may arrive as strings.
  var totalCopies = Number(data.total_copies);
  var availableCopies = Number(data.available_copies);

  if (availableCopies > totalCopies) {
    throw ApiError.badRequest(
      "Available copies cannot exceed total copies"
    );
  }

  var code = await queries.nextCode();

  var coverFile =
    files && files.cover && files.cover[0]
      ? files.cover[0]
      : null;

  var bookFile =
    files && files.bookFile && files.bookFile[0]
      ? files.bookFile[0]
      : null;

  var payload = {
    code: code,
    title: data.title,
    author: data.author,
    category_slug: data.category_slug || null,
    publisher: data.publisher || null,
    year: data.year ? Number(data.year) : null,
    isbn: data.isbn || null,
    pages: data.pages ? Number(data.pages) : null,
    edition: data.edition || null,
    editor: data.editor || null,
    language: data.language || "English",
    total_copies: totalCopies,
    available_copies: availableCopies,
    summary: data.summary || null,
    keywords: parseList(data.keywords),
    subjects: parseList(data.subjects),
    cover: coverFile ? coverFile.path : null,
    file_url: bookFile ? bookFile.path : null,
    file_public_id: bookFile ? bookFile.filename : null
  };

  var id = await queries.create(payload);

  return getById(id);
}

/* ---------- UPDATE ---------- */

async function update(id, data, files) {
  var existing = await queries.findById(id);

  if (!existing) {
    throw ApiError.notFound("Book not found");
  }

  if (
    data.total_copies !== undefined &&
    data.available_copies === undefined
  ) {
    throw ApiError.badRequest(
      "When changing total copies, also set available copies"
    );
  }

  // Compare numeric values.
  var totalCopies =
    data.total_copies !== undefined
      ? Number(data.total_copies)
      : Number(existing.total_copies);

  var availableCopies =
    data.available_copies !== undefined
      ? Number(data.available_copies)
      : Number(existing.available_copies);

  if (availableCopies > totalCopies) {
    throw ApiError.badRequest(
      "Available copies cannot exceed total copies"
    );
  }

  var payload = {};

  if (data.title !== undefined) {
    payload.title = data.title;
  }

  if (data.author !== undefined) {
    payload.author = data.author;
  }

  if (data.category_slug !== undefined) {
    payload.category_slug = data.category_slug || null;
  }

  if (data.publisher !== undefined) {
    payload.publisher = data.publisher || null;
  }

  if (data.year !== undefined) {
    payload.year = data.year ? Number(data.year) : null;
  }

  if (data.isbn !== undefined) {
    payload.isbn = data.isbn || null;
  }

  if (data.pages !== undefined) {
    payload.pages = data.pages ? Number(data.pages) : null;
  }

  if (data.edition !== undefined) {
    payload.edition = data.edition || null;
  }

  if (data.editor !== undefined) {
    payload.editor = data.editor || null;
  }

  if (data.language !== undefined) {
    payload.language = data.language || "English";
  }

  if (data.total_copies !== undefined) {
    payload.total_copies = totalCopies;
  }

  if (data.available_copies !== undefined) {
    payload.available_copies = availableCopies;
  }

  if (data.summary !== undefined) {
    payload.summary = data.summary || null;
  }

  if (data.keywords !== undefined) {
    payload.keywords = parseList(data.keywords);
  }

  if (data.subjects !== undefined) {
    payload.subjects = parseList(data.subjects);
  }

  var coverFile =
    files && files.cover && files.cover[0]
      ? files.cover[0]
      : null;

  var bookFile =
    files && files.bookFile && files.bookFile[0]
      ? files.bookFile[0]
      : null;

  if (coverFile) {
    payload.cover = coverFile.path;
  }

  if (bookFile) {
    payload.file_url = bookFile.path;
    payload.file_public_id = bookFile.filename;
  }

  await queries.update(id, payload);

  return getById(id);
}

/* ---------- DELETE ---------- */

async function remove(id) {
  var existing = await queries.findById(id);

  if (!existing) {
    throw ApiError.notFound("Book not found");
  }

  await queries.remove(id);

  return { deleted: true };
}

/* ---------- STATS ---------- */

async function stats() {
  return await queries.stats();
}

/* ---------- EXPORT ---------- */

module.exports = {
  list: list,
  getById: getById,
  create: create,
  update: update,
  remove: remove,
  stats: stats
};