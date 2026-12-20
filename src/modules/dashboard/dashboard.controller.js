"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./dashboard.service");

var summary = asyncHandler(async function (req, res) {
  var data = await service.summary();

  /* Include the signed-in admin info — so the frontend can render
     "Welcome, <name>" from one API call instead of two. */
  var admin = req.admin;

  return response.success(res, {
    counts: data,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
      avatar: admin.avatar || null
    }
  });
});

module.exports = { summary: summary };