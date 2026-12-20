"use strict";

var ApiError = require("../../utils/ApiError");
var groq = require("../../config/groq");
var env = require("../../config/env");
var queries = require("./study.queries");

/* ---------- Build the system prompt ----------
   Two modes:
     • grounded  — sourceText was provided; answer from it only
     • general   — no source; act as a general academic/library helper
--------------------------------------------------------------- */
function buildSystemPrompt(sourceText, sourceLabel) {
  var hasSource = !!(sourceText && sourceText.trim().length >= 1);

  if (!hasSource) {
    return (
      "You are the Zanzibar University Library Study Assistant. " +
      "The user has NOT provided a source text this time. " +
      "Act as a friendly, professional academic tutor and library helper. " +
      "You may explain general study skills, library services, " +
      "how to use the catalogue and the AI Study Assistant, and " +
      "answer general academic questions clearly and concisely. " +
      "If the user asks about the contents of a specific book that has not been provided, " +
      "tell them they can pick that book from the 'Search a book' tab or paste a passage, " +
      "and then ask again for a grounded answer.\n\n" +
      "You can also:\n" +
      "- Summarise a text the user pastes\n" +
      "- Explain concepts simply\n" +
      "- Generate revision questions\n" +
      "- Translate explanations to Kiswahili"
    );
  }

  return (
    "You are the Zanzibar University Library Study Assistant. " +
    "You help students understand the source text they have provided. " +
    "Always answer based on the source text below. If the answer is not in the source, " +
    "say so clearly — do not invent facts.\n\n" +
    "You can:\n" +
    "- Summarise the source\n" +
    "- Explain concepts from the source simply\n" +
    "- Generate revision questions from the source\n" +
    "- Translate explanations to Kiswahili\n\n" +
    "Source" + (sourceLabel ? " (" + sourceLabel + ")" : "") + ":\n" +
    "---\n" +
    sourceText.slice(0, 12000) + "\n" +
    "---"
  );
}

/* ---------- Chat ---------- */

async function chat(opts) {
  var sourceText = (opts.sourceText || "").trim();
  var message = (opts.message || "").trim();
  var history = Array.isArray(opts.history) ? opts.history : [];
  var sourceLabel = opts.sourceLabel || null;

  if (!message) {
    throw ApiError.badRequest("Message is empty.");
  }

  var messages = [
    { role: "system", content: buildSystemPrompt(sourceText, sourceLabel) }
  ];

  var trimmedHistory = history.slice(-8).filter(function (h) {
    return h && (h.role === "user" || h.role === "assistant") && typeof h.content === "string";
  });
  trimmedHistory.forEach(function (h) {
    messages.push({ role: h.role, content: h.content.slice(0, 2000) });
  });

  messages.push({ role: "user", content: message });

  try {
    var completion = await groq.chat.completions.create({
      model: env.groq.model,
      messages: messages,
      temperature: 0.5,
      max_completion_tokens: 1024,
      top_p: 1
    });

    var reply = (completion.choices[0] && completion.choices[0].message && completion.choices[0].message.content) || "";

    return {
      reply: reply,
      model: env.groq.model
    };
  } catch (err) {
    console.error("[study.service] Groq error:", err && err.message ? err.message : err);
    if (err && err.status) console.error("[study.service] Groq status:", err.status);
    if (err && err.error) console.error("[study.service] Groq error body:", JSON.stringify(err.error));

    if (err && err.status === 429) {
      throw ApiError.badRequest("The AI is busy right now. Please try again in a moment.");
    }
    if (err && err.status === 401) {
      throw ApiError.badRequest("AI service is not configured correctly. Contact the library team.");
    }
    if (err && err.status === 400) {
      throw ApiError.badRequest("The AI could not process that request. Try a shorter source text.");
    }
    if (err && err.status === 413) {
      throw ApiError.badRequest("The source text is too large for the AI. Please shorten it.");
    }
    throw ApiError.badRequest("Could not get a reply from the AI. Please try again.");
  }
}

/* ---------- Get a book as a study source ---------- */

async function getBookSource(id) {
  var book = await queries.findBookById(id);
  if (!book) throw ApiError.notFound("Book not found");

  var parts = [];
  parts.push(book.title || "");
  if (book.author) parts.push("Author: " + book.author);
  if (book.isbn) parts.push("ISBN: " + book.isbn);
  if (book.publisher) parts.push("Publisher: " + book.publisher);
  if (book.year) parts.push("Year: " + book.year);
  if (book.edition) parts.push("Edition: " + book.edition);
  if (book.editor) parts.push("Edited by: " + book.editor);
  if (book.pages) parts.push("Pages: " + book.pages);
  if (book.language) parts.push("Language: " + book.language);
  if (book.category_label) parts.push("Category: " + book.category_label);

  var summary = book.summary || "";
  if (summary) {
    parts.push("");
    parts.push(summary);
  }

  var keywords = book.keywords;
  var subjects = book.subjects;
  if (typeof keywords === "string") { try { keywords = JSON.parse(keywords); } catch (e) { keywords = []; } }
  if (typeof subjects === "string") { try { subjects = JSON.parse(subjects); } catch (e) { subjects = []; } }
  if (Array.isArray(keywords) && keywords.length) parts.push("Keywords: " + keywords.join(", "));
  if (Array.isArray(subjects) && subjects.length) parts.push("Subjects: " + subjects.join(", "));

  return {
    id: book.id,
    title: book.title,
    author: book.author,
    sourceText: parts.join("\n"),
    sourceLabel: book.title
  };
}

module.exports = { chat: chat, getBookSource: getBookSource };