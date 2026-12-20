"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./messages.service");

/* ---------- Public: submit the contact form ---------- */

var create = asyncHandler(async function (req, res) {
  var msg = await service.create(req.body);
  return response.created(res, msg);
});

/* ---------- Admin: list ---------- */

var list = asyncHandler(async function (req, res) {
  var result = await service.list({
    q: req.query.q,
    status: req.query.status,
    sort: req.query.sort,
    page: req.query.page,
    limit: req.query.limit
  });
  return response.paged(res, result.data, result.meta);
});

/* ---------- Admin: single ---------- */

var getById = asyncHandler(async function (req, res) {
  var msg = await service.getById(req.params.id);
  return response.success(res, msg);
});

/* ---------- Admin: 4 stats ---------- */

var stats = asyncHandler(async function (req, res) {
  var result = await service.stats();
  return response.success(res, result);
});

/* ---------- Admin: mark read / unread ---------- */

var setRead = asyncHandler(async function (req, res) {
  var msg = await service.setRead(req.params.id, req.body.read);
  return response.success(res, msg);
});

/* ---------- Admin: mark all read ---------- */

var markAllRead = asyncHandler(async function (req, res) {
  var result = await service.markAllRead();
  return response.success(res, result);
});

/* ---------- Admin: delete ---------- */

var remove = asyncHandler(async function (req, res) {
  var result = await service.remove(req.params.id);
  return response.success(res, result);
});

module.exports = {
  create: create,
  list: list,
  getById: getById,
  stats: stats,
  setRead: setRead,
  markAllRead: markAllRead,
  remove: remove
};