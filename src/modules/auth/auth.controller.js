"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./auth.service");

var login = asyncHandler(async function (req, res) {
  var result = await service.login(req.body.email, req.body.password);
  return response.success(res, result);
});

var me = asyncHandler(async function (req, res) {
  return response.success(res, {
    id: req.admin.id,
    email: req.admin.email,
    name: req.admin.name,
    role: req.admin.role,
    avatar: req.admin.avatar || null,
    settings: req.admin.settings || { notifMessages: true, notifBooks: true, notifWeekly: false },
    createdAt: req.admin.created_at
  });
});

var logout = asyncHandler(async function (req, res) {
  var result = await service.logout(req.admin.id);
  return response.success(res, result);
});

module.exports = { login: login, me: me, logout: logout };