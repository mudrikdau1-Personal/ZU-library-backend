"use strict";

var express = require("express");
var router = express.Router();

router.get("/health", function (req, res) {
  res.status(200).json({
    ok: true,
    status: "healthy",
    service: "zulib-backend",
    time: new Date().toISOString()
  });
});

router.use("/auth",       require("../modules/auth/auth.routes"));
router.use("/settings",   require("../modules/settings/settings.routes"));
router.use("/books",      require("../modules/books/books.routes"));
router.use("/categories", require("../modules/categories/categories.routes"));
router.use("/messages",   require("../modules/messages/messages.routes"));
router.use("/reports",    require("../modules/reports/reports.routes"));
router.use("/dashboard",  require("../modules/dashboard/dashboard.routes"));
router.use("/stats",      require("../modules/stats/stats.routes"));
router.use("/members",    require("../modules/members/members.routes"));
router.use("/study",      require("../modules/study/study.routes"));

module.exports = router;