"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./books.service");

var list = asyncHandler(async function (req, res) {
  var result = await service.list({
    q: req.query.q,
    category: req.query.category,
    availability: req.query.availability,
    sort: req.query.sort,
    page: req.query.page,
    limit: req.query.limit
  });
  return response.paged(res, result.data, result.meta);
});

var getById = asyncHandler(async function (req, res) {
  var book = await service.getById(req.params.id);
  return response.success(res, book);
});

var create = asyncHandler(async function (req, res) {
  var book = await service.create(req.body, req.files);
  return response.created(res, book);
});

var update = asyncHandler(async function (req, res) {
  var book = await service.update(req.params.id, req.body, req.files);
  return response.success(res, book);
});

var remove = asyncHandler(async function (req, res) {
  var result = await service.remove(req.params.id);
  return response.success(res, result);
});

var stats = asyncHandler(async function (req, res) {
  var result = await service.stats();
  return response.success(res, result);
});

module.exports = {
  list: list,
  getById: getById,
  create: create,
  update: update,
  remove: remove,
  stats: stats
};