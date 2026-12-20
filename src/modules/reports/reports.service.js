"use strict";

var queries = require("./reports.queries");

async function summary() {
  var cards = await queries.summaryCards();
  return {
    books: {
      titles: Number(cards.book_titles),
      copies: Number(cards.book_copies)
    },
    categories: Number(cards.categories),
    messagesThisMonth: Number(cards.messages_this_month)
  };
}

async function booksByCategory() {
  var rows = await queries.booksByCategory();
  return rows.map(function (r) {
    return { slug: r.slug, label: r.label, count: Number(r.count) };
  });
}

async function availability() {
  return await queries.availability();
}

async function booksOverTime() {
  return await queries.booksOverTime();
}

async function recentActivity(limit) {
  var rows = await queries.recentActivity(limit);
  return rows;
}

/* ---------- All data in one call (used by the PDF export) ---------- */

async function fullReport() {
  var results = await Promise.all([
    summary(),
    booksByCategory(),
    availability(),
    booksOverTime(),
    recentActivity(8)
  ]);
  return {
    summary: results[0],
    booksByCategory: results[1],
    availability: results[2],
    booksOverTime: results[3],
    recentActivity: results[4],
    generatedAt: new Date().toISOString()
  };
}

module.exports = {
  summary: summary,
  booksByCategory: booksByCategory,
  availability: availability,
  booksOverTime: booksOverTime,
  recentActivity: recentActivity,
  fullReport: fullReport
};