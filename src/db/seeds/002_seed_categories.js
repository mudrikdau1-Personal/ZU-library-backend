"use strict";

var database = require("../../config/database");
var logger = require("../../utils/logger");

var CATEGORIES = [
  { slug: "law",          label_en: "Law",                 label_sw: "Sheria",              icon: "scale" },
  { slug: "business",     label_en: "Business",            label_sw: "Biashara",            icon: "briefcase" },
  { slug: "education",    label_en: "Education",           label_sw: "Elimu",               icon: "graduation-cap" },
  { slug: "computer-science", label_en: "Computer Science", label_sw: "Sayansi ya Kompyuta", icon: "cpu" },
  { slug: "health",       label_en: "Health Sciences",     label_sw: "Sayansi ya Afya",     icon: "heart-pulse" },
  { slug: "agriculture",  label_en: "Agriculture",         label_sw: "Kilimo",              icon: "leaf" },
  { slug: "literature",   label_en: "Literature",          label_sw: "Fasihi",              icon: "feather" },
  { slug: "mathematics",  label_en: "Mathematics",         label_sw: "Hisabati",            icon: "sigma" },
  { slug: "social-sciences", label_en: "Social Sciences",  label_sw: "Sayansi ya Jamii",    icon: "users" },
  { slug: "natural-sciences", label_en: "Natural Sciences", label_sw: "Sayansi Asilia",     icon: "leaf" },
  { slug: "engineering",  label_en: "Engineering",         label_sw: "Uhandisi",            icon: "wrench" },
  { slug: "history",      label_en: "History",             label_sw: "Historia",            icon: "landmark" },
  { slug: "philosophy",   label_en: "Philosophy",          label_sw: "Falsafa",             icon: "feather" },
  { slug: "religion",     label_en: "Religion",            label_sw: "Dini",                icon: "flag" },
  { slug: "environment",  label_en: "Environment",         label_sw: "Mazingira",           icon: "trees" },
  { slug: "library",      label_en: "Library Science",     label_sw: "Sayansi ya Maktaba",  icon: "library" }
];

async function up() {
  var pool = database.pool;
  for (var i = 0; i < CATEGORIES.length; i++) {
    var c = CATEGORIES[i];
    await pool.query(
      "INSERT IGNORE INTO categories (slug, label_en, label_sw, icon) VALUES (?, ?, ?, ?)",
      [c.slug, c.label_en, c.label_sw, c.icon]
    );
  }
  logger.info("Seeded " + CATEGORIES.length + " categories.");
}

module.exports = { up: up };