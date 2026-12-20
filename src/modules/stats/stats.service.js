"use strict";

var queries = require("./stats.queries");

async function publicStats() {
  var row = await queries.publicStats();

  return {
    booksCatalogued: Number(row.books_catalogued),
    subjectAreas: Number(row.subject_areas),
    members: Number(row.members_count),          /* real count from DB */
    activeMembers: Number(row.active_members),   /* optional — nice to have */
    totalCategories: Number(row.total_categories),
    messages: Number(row.messages)
  };
}

module.exports = { publicStats: publicStats };