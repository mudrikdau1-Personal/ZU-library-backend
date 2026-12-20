"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./settings.service");

var getProfile = asyncHandler(async function (req, res) {
  var data = await service.getProfile(req.admin.id);
  return response.success(res, data);
});

var updateProfile = asyncHandler(async function (req, res) {
  var data = await service.updateProfile(req.admin.id, req.body);
  return response.success(res, data);
});

var changePassword = asyncHandler(async function (req, res) {
  var result = await service.changePassword(
    req.admin.id,
    req.body.currentPassword,
    req.body.newPassword,
    req.body.confirmPassword
  );
  return response.success(res, result);
});

var updateSettings = asyncHandler(async function (req, res) {
  var settings = await service.updateSettings(req.admin.id, req.body);
  return response.success(res, { settings: settings });
});

var resetAccount = asyncHandler(async function (req, res) {
  var result = await service.resetAccount(req.admin.id);
  return response.success(res, result);
});

var signOutEverywhere = asyncHandler(async function (req, res) {
  var result = await service.signOutEverywhere(req.admin.id);
  return response.success(res, result);
});

module.exports = {
  getProfile: getProfile,
  updateProfile: updateProfile,
  changePassword: changePassword,
  updateSettings: updateSettings,
  resetAccount: resetAccount,
  signOutEverywhere: signOutEverywhere
};