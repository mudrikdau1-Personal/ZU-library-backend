"use strict";

var ApiError = require("../../utils/ApiError");
var queries = require("./categories.queries");

async function list() {
  var rows = await queries.listWithCounts();
  return rows.map(function (r) {
    return {
      slug: r.slug,
      label: r.label_en,
      labelSw: r.label_sw,
      icon: r.icon,
      bookCount: Number(r.book_count)
    };
  });
}

async function getBySlug(slug) {
  var row = await queries.findBySlug(slug);
  if (!row) throw ApiError.notFound("Category not found");
  return {
    slug: row.slug,
    label: row.label_en,
    labelSw: row.label_sw,
    icon: row.icon
  };
}

module.exports = { list: list, getBySlug: getBySlug };