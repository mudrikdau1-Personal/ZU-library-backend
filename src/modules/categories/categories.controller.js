"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./categories.service");

var list = asyncHandler(async function (req, res) {
  var data = await service.list();
  return response.success(res, data);
});

var getBySlug = asyncHandler(async function (req, res) {
  var data = await service.getBySlug(req.params.slug);
  return response.success(res, data);
});

module.exports = { list: list, getBySlug: getBySlug };