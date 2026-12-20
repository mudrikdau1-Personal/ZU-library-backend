"use strict";

var asyncHandler = require("../../utils/asyncHandler");
var response = require("../../utils/response");
var service = require("./reports.service");
var pdf = require("./reports.pdf");

/* ---------- The 4 summary cards ---------- */

var summary = asyncHandler(async function (req, res) {
  var data = await service.summary();
  return response.success(res, data);
});

/* ---------- Chart 1 ---------- */

var booksByCategory = asyncHandler(async function (req, res) {
  var data = await service.booksByCategory();
  return response.success(res, data);
});

/* ---------- Chart 2 ---------- */

var availability = asyncHandler(async function (req, res) {
  var data = await service.availability();
  return response.success(res, data);
});

/* ---------- Chart 3 ---------- */

var booksOverTime = asyncHandler(async function (req, res) {
  var data = await service.booksOverTime();
  return response.success(res, data);
});

/* ---------- Chart 4 ---------- */

var recentActivity = asyncHandler(async function (req, res) {
  var limit = parseInt(req.query.limit, 10) || 8;
  var data = await service.recentActivity(limit);
  return response.success(res, data);
});

/* ---------- Full report (single call for the frontend) ---------- */

var full = asyncHandler(async function (req, res) {
  var data = await service.fullReport();
  return response.success(res, data);
});

/* ---------- PDF export ---------- */

var exportPDF = asyncHandler(async function (req, res) {
  var data = await service.fullReport();
  var doc = pdf.buildPDF(data);

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="zulib-report-' + new Date().toISOString().slice(0, 10) + '.pdf"'
  );

  doc.pipe(res);
});

module.exports = {
  summary: summary,
  booksByCategory: booksByCategory,
  availability: availability,
  booksOverTime: booksOverTime,
  recentActivity: recentActivity,
  full: full,
  exportPDF: exportPDF
};