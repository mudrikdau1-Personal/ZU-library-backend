"use strict";

var ApiError = require("../../utils/ApiError");
var queries = require("./members.queries");

async function list(opts) {
  var page = Math.max(1, parseInt(opts.page, 10) || 1);
  var limit = Math.min(100, Math.max(1, parseInt(opts.limit, 10) || 20));
  var result = await queries.list({
    q: opts.q || "",
    status: opts.status || "",
    page: page,
    limit: limit
  });
  return {
    data: result.rows,
    meta: { page: page, limit: limit, total: result.total }
  };
}

async function getById(id) {
  var m = await queries.findById(id);
  if (!m) throw ApiError.notFound("Member not found");
  return m;
}

async function create(data) {
  var code = await queries.nextCode();
  data.code = code;
  var id = await queries.create(data);
  return getById(id);
}

async function update(id, data) {
  var existing = await queries.findById(id);
  if (!existing) throw ApiError.notFound("Member not found");
  await queries.update(id, data);
  return getById(id);
}

async function remove(id) {
  var existing = await queries.findById(id);
  if (!existing) throw ApiError.notFound("Member not found");
  await queries.remove(id);
  return { deleted: true };
}

module.exports = {
  list: list,
  getById: getById,
  create: create,
  update: update,
  remove: remove
};