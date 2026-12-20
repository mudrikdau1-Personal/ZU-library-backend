"use strict";

var PDFDocument = require("pdfkit");
var fs = require("fs");
var path = require("path");

/**
 * Build a professional PDF report from the provided data.
 * Returns a Readable stream — the controller pipes it to the response.
 */
function buildPDF(data) {
  var doc = new PDFDocument({ margin: 40, size: "A4" });

  /* ---------- Header with crest + title ---------- */

  var logoPath = path.join(process.cwd(), "assets", "logo.png");
  var hasLogo = fs.existsSync(logoPath);

  if (hasLogo) {
    try { doc.image(logoPath, 40, 40, { width: 60 }); } catch (e) {}
  }

  doc.fontSize(18).fillColor("#0F6B3E").text("Zanzibar University Digital Library", 110, 46);
  doc.fontSize(10).fillColor("#666").text("Library Report", 110, 70);
  doc.fontSize(9).fillColor("#888").text(
    "Generated: " + new Date(data.generatedAt).toLocaleString("en-GB"),
    110, 86
  );

  doc.moveTo(40, 115).lineTo(doc.page.width - 40, 115).strokeColor("#E1E6E4").stroke();

  /* ---------- Summary cards ---------- */

  var y = 130;
  doc.fontSize(13).fillColor("#0F6B3E").text("Summary", 40, y);
  y += 22;

  var cards = [
    { label: "Book titles", value: String(data.summary.books.titles) },
    { label: "Total copies", value: String(data.summary.books.copies) },
    { label: "Categories", value: String(data.summary.categories) },
    { label: "Messages this month", value: String(data.summary.messagesThisMonth) }
  ];

  var cardW = (doc.page.width - 80) / 4 - 8;
  cards.forEach(function (c, i) {
    var x = 40 + i * (cardW + 8);
    doc.rect(x, y, cardW, 50).fillAndStroke("#F2FAF5", "#C8E6D5");
    doc.fillColor("#47524F").fontSize(8).text(c.label, x + 10, y + 10);
    doc.fillColor("#0F6B3E").fontSize(20).text(c.value, x + 10, y + 24);
  });

  y += 70;

  /* ---------- Books by category ---------- */

  doc.fontSize(13).fillColor("#0F6B3E").text("Books by category", 40, y);
  y += 20;
  doc.fontSize(9).fillColor("#47524F");

  var maxCount = 0;
  data.booksByCategory.forEach(function (c) { if (c.count > maxCount) maxCount = c.count; });

  data.booksByCategory.slice(0, 16).forEach(function (c) {
    var label = c.label || c.slug;
    var pct = maxCount ? (c.count / maxCount) : 0;
    doc.fillColor("#0B1512").text(label, 40, y, { width: 140 });
    doc.fillColor("#F0F3F1").rect(190, y + 3, 260, 8).fill();
    doc.fillColor("#147C4A").rect(190, y + 3, 260 * pct, 8).fill();
    doc.fillColor("#47524F").text(String(c.count), 460, y, { width: 40, align: "right" });
    y += 16;
  });

  y += 10;

  /* ---------- Availability ---------- */

  doc.fontSize(13).fillColor("#0F6B3E").text("Availability", 40, y);
  y += 22;
  doc.fontSize(10).fillColor("#0B1512").text(
    data.availability.available_percent + "% available",
    40, y
  );
  y += 14;
  doc.fontSize(9).fillColor("#47524F");
  doc.text(
    "Available copies: " + data.availability.available_copies + " / Total: " + data.availability.total_copies,
    40, y
  );
  y += 14;
  doc.text("On loan: " + data.availability.on_loan_copies, 40, y);
  y += 24;

  /* ---------- Books added over time ---------- */

  doc.fontSize(13).fillColor("#0F6B3E").text("Books added over time (last 12 months)", 40, y);
  y += 22;

  var maxMonth = 1;
  data.booksOverTime.forEach(function (m) { if (m.count > maxMonth) maxMonth = m.count; });

  var chartW = doc.page.width - 80;
  var barW = chartW / data.booksOverTime.length - 4;
  data.booksOverTime.forEach(function (m, i) {
    var x = 40 + i * (barW + 4);
    var h = (m.count / maxMonth) * 60;
    doc.fillColor("#147C4A").rect(x, y + 70 - h, barW, h).fill();
    doc.fillColor("#47524F").fontSize(7).text(m.label, x, y + 74, { width: barW, align: "center" });
    if (m.count > 0) {
      doc.fillColor("#0B1512").fontSize(7).text(String(m.count), x, y + 60 - h, { width: barW, align: "center" });
    }
  });
  y += 100;

  /* ---------- Recent activity ---------- */

  doc.fontSize(13).fillColor("#0F6B3E").text("Recent activity", 40, y);
  y += 20;
  data.recentActivity.forEach(function (ev) {
    if (y > doc.page.height - 60) { doc.addPage(); y = 40; }
    var type = ev.type === "book" ? "BOOK" : "MSG";
    var dateStr = new Date(ev.date).toLocaleDateString("en-GB");
    doc.fontSize(9).fillColor("#0B1512").text("[" + type + "]", 40, y);
    doc.fillColor("#47524F").text(ev.title, 80, y, { width: 320 });
    doc.fillColor("#888").text(dateStr, 430, y, { width: 100, align: "right" });
    y += 16;
  });

  /* ---------- Footer ---------- */

  doc.fontSize(8).fillColor("#888").text(
    "Zanzibar University Digital Library — Admin Report",
    40,
    doc.page.height - 30,
    { align: "center", width: doc.page.width - 80 }
  );

  doc.end();
  return doc;
}

module.exports = { buildPDF: buildPDF };