"use strict";

var queries = require("./dashboard.queries");

async function summary() {
  var cards = await queries.summaryCards();

  return {
    booksCatalogued: Number(cards.books_catalogued),
    totalCategories: Number(cards.total_categories),
    messages: Number(cards.messages)
  };
}

module.exports = {
  summary: summary
};