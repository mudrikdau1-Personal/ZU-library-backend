"use strict";

require("dotenv").config();

function required(name) {
  var v = process.env[name];
  if (v === undefined || v === "") {
    throw new Error("Missing required environment variable: " + name);
  }
  return v;
}

function optional(name, fallback) {
  var v = process.env[name];
  return v === undefined || v === "" ? fallback : v;
}

function number(name, fallback) {
  var v = process.env[name];
  if (v === undefined || v === "") return fallback;
  var n = Number(v);
  if (isNaN(n)) throw new Error("Environment variable " + name + " must be a number");
  return n;
}

var env = {
  nodeEnv: optional("NODE_ENV", "development"),
  port: number("PORT", 5000),
  corsOrigin: optional("CORS_ORIGIN", "*"),

  db: {
    host: optional("DB_HOST", "localhost"),
    port: number("DB_PORT", 3306),
    user: optional("DB_USER", "root"),
    password: optional("DB_PASSWORD", ""),
    name: required("DB_NAME")
  },

  jwt: {
    secret: required("JWT_SECRET"),
    expiresIn: optional("JWT_EXPIRES_IN", "7d")
  },

  upload: {
    dir: optional("UPLOAD_DIR", "uploads"),
    maxCoverSizeMb: number("MAX_COVER_SIZE_MB", 2),
    maxBookFileSizeMb: number("MAX_BOOK_FILE_SIZE_MB", 50),
    maxStudyDocSizeMb: number("MAX_STUDY_DOC_SIZE_MB", 15)
  },

  cloudinary: {
    cloudName: required("CLOUDINARY_CLOUD_NAME"),
    apiKey: required("CLOUDINARY_API_KEY"),
    apiSecret: required("CLOUDINARY_API_SECRET")
  },

  groq: {
    apiKey: required("GROQ_API_KEY"),
    model: optional("GROQ_MODEL", "openai/gpt-oss-120b")
  }
};

env.isDev = env.nodeEnv === "development";
env.isProd = env.nodeEnv === "production";

module.exports = env;