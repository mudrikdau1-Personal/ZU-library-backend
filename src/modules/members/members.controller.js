"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./members.service");

var list = asyncHandler(async function (req, res) {
  var result = await service.list({
    q: req.query.q,
    status: req.query.status,
    page: req.query.page,
    limit: req.query.limit
  });
  return response.paged(res, result.data, result.meta);
});

var getById = asyncHandler(async function (req, res) {
  return response.success(res, await service.getById(req.params.id));
});

var create = asyncHandler(async function (req, res) {
  return response.created(res, await service.create(req.body));
});

var update = asyncHandler(async function (req, res) {
  return response.success(res, await service.update(req.params.id, req.body));
});

var remove = asyncHandler(async function (req, res) {
  return response.success(res, await service.remove(req.params.id));
});

module.exports = {
  list: list,
  getById: getById,
  create: create,
  update: update,
  remove: remove
};