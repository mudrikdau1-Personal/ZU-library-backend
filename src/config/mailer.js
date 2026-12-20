"use strict";

var nodemailer = require("nodemailer");

function enabled() {
  return String(process.env.EMAIL_ENABLED || "false").toLowerCase() === "true" &&
    !!process.env.SMTP_USER &&
    !!process.env.SMTP_PASS &&
    !!process.env.EMAIL_TO;
}

var transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!enabled()) return null;

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 465),
    secure: String(process.env.SMTP_SECURE || "true") === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
  return transporter;
}

async function notifyNewMessage(msg) {
  if (!enabled()) return { skipped: true, reason: "EMAIL_ENABLED is false or SMTP not set" };
  var tx = getTransporter();
  if (!tx) return { skipped: true, reason: "transporter not configured" };

  var to = process.env.EMAIL_TO;
  var from = process.env.EMAIL_FROM || process.env.SMTP_USER;
  var subject = "[ZULib] New message: " + (msg.subject || "(no subject)");

  var text =
    "You have a new message in the Zanzibar University Library admin panel.\n\n" +
    "From: " + (msg.name || "?") + " <" + (msg.email || "?") + ">\n" +
    "Subject: " + (msg.subject || "(no subject)") + "\n" +
    "Received: " + new Date().toISOString() + "\n\n" +
    "--- Message ---\n" +
    (msg.message || "") + "\n";

  var html =
    "<h3>New message — Zanzibar University Library</h3>" +
    "<p><strong>From:</strong> " + escapeHtml(msg.name || "?") +
    " &lt;" + escapeHtml(msg.email || "?") + "&gt;</p>" +
    "<p><strong>Subject:</strong> " + escapeHtml(msg.subject || "(no subject)") + "</p>" +
    "<p><strong>Received:</strong> " + escapeHtml(new Date().toISOString()) + "</p>" +
    "<hr>" +
    "<p style=\"white-space: pre-wrap;\">" + escapeHtml(msg.message || "") + "</p>" +
    "<hr>" +
    "<p style=\"color:#888;font-size:12px;\">Open the admin panel → Messages to reply.</p>";

  try {
    await tx.sendMail({ from: from, to: to, subject: subject, text: text, html: html });
    return { sent: true, to: to };
  } catch (err) {
    console.error("[mailer] Failed to send notification:", err && err.message ? err.message : err);
    return { sent: false, error: err && err.message ? err.message : String(err) };
  }
}

function escapeHtml(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

module.exports = {
  enabled: enabled,
  notifyNewMessage: notifyNewMessage
};