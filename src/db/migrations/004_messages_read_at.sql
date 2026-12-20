"use strict";

var database = require("../../config/database");
var logger = require("../../utils/logger");

var MEMBERS = [
  { full_name: "Amina Said",          email: "amina.said@student.zu.ac.tz",       phone: "+255 774 100 100", department: "Computer Science",   year_of_study: "Year 2", student_id: "ZU/CS/2024/001" },
  { full_name: "Juma Bakari",         email: "juma.bakari@student.zu.ac.tz",      phone: "+255 774 100 101", department: "Business",           year_of_study: "Year 3", student_id: "ZU/BUS/2024/002" },
  { full_name: "Fatma Ali",           email: "fatma.ali@student.zu.ac.tz",        phone: "+255 774 100 102", department: "Education",          year_of_study: "Year 1", student_id: "ZU/EDU/2024/003" },
  { full_name: "Salma Hamad",         email: "salma.hamad@student.zu.ac.tz",      phone: "+255 774 100 103", department: "Law",                year_of_study: "Year 4", student_id: "ZU/LAW/2024/004" },
  { full_name: "Khalid Mohammed",     email: "khalid.m@student.zu.ac.tz",         phone: "+255 774 100 104", department: "Engineering",        year_of_study: "Year 2", student_id: "ZU/ENG/2024/005" },
  { full_name: "Zainab Omar",         email: "zainab.omar@student.zu.ac.tz",      phone: "+255 774 100 105", department: "Health Sciences",    year_of_study: "Year 3", student_id: "ZU/HS/2024/006" },
  { full_name: "Hassan Mwinyi",       email: "hassan.mwinyi@student.zu.ac.tz",    phone: "+255 774 100 106", department: "Agriculture",        year_of_study: "Year 1", student_id: "ZU/AGR/2024/007" },
  { full_name: "Mariam Suleiman",     email: "mariam.suleiman@student.zu.ac.tz",  phone: "+255 774 100 107", department: "Literature",         year_of_study: "Year 2", student_id: "ZU/LIT/2024/008" },
  { full_name: "Ali Abdalla",         email: "ali.abdalla@student.zu.ac.tz",      phone: "+255 774 100 108", department: "Mathematics",        year_of_study: "Year 3", student_id: "ZU/MATH/2024/009" },
  { full_name: "Rehema Juma",         email: "rehema.juma@student.zu.ac.tz",      phone: "+255 774 100 109", department: "Social Sciences",    year_of_study: "Year 4", student_id: "ZU/SOC/2024/010" }
];

async function up() {
  var pool = database.pool;

  /* Skip if members already exist */
  var [countRows] = await pool.query("SELECT COUNT(*) AS n FROM members");
  if (countRows[0].n > 0) {
    logger.info("Members already seeded (" + countRows[0].n + ") — skipping.");
    return;
  }

  for (var i = 0; i < MEMBERS.length; i++) {
    var m = MEMBERS[i];
    var code = "MB-" + String(i + 1).padStart(4, "0");
    await pool.query(
      "INSERT IGNORE INTO members (code, full_name, email, phone, department, year_of_study, student_id, status) " +
      "VALUES (?, ?, ?, ?, ?, ?, ?, 'active')",
      [code, m.full_name, m.email, m.phone, m.department, m.year_of_study, m.student_id]
    );
  }
  logger.info("Seeded " + MEMBERS.length + " members.");
}

module.exports = { up: up };