"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./study.service");

var chat = asyncHandler(async function (req, res) {
  var result = await service.chat({
    sourceText: req.body.sourceText,
    sourceLabel: req.body.sourceLabel,
    message: req.body.message,
    history: req.body.history
  });
  return response.success(res, result);
});

var getBook = asyncHandler(async function (req, res) {
  var result = await service.getBookSource(req.params.id);
  return response.success(res, result);
});

module.exports = { chat: chat, getBook: getBook };