"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./stats.service");

var publicStats = asyncHandler(async function (req, res) {
  var data = await service.publicStats();
  return response.success(res, data);
});

module.exports = { publicStats: publicStats };