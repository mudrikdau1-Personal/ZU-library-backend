"use strict";

var path = require("path");
var multer = require("multer");
var cloudinary = require("cloudinary").v2;
var { CloudinaryStorage } = require("multer-storage-cloudinary-v2");
var env = require("./env");
var ApiError = require("../utils/ApiError");

cloudinary.config({
  cloud_name: env.cloudinary.cloudName,
  api_key:    env.cloudinary.apiKey,
  api_secret: env.cloudinary.apiSecret,
  secure:     true
});

/* ------------------------------------------------------------
   Cover image storage (resource_type: "image")
   ------------------------------------------------------------ */
var coverStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "zulib/covers",
    resource_type: "image",
    allowed_formats: ["jpg", "jpeg", "png", "webp"]
  }
});

/* ------------------------------------------------------------
   Book file storage (resource_type: "raw")

   IMPORTANT: For raw files, Cloudinary requires the file
   extension to be part of the public_id. Otherwise the
   returned URL has no .pdf suffix and the browser cannot
   open it as a PDF.

   We explicitly pass `format` and `keep_original_extension`
   so the public_id and URL include the original extension.
   ------------------------------------------------------------ */
var bookFileStorage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: async function (req, file) {
    var ext = path.extname(file.originalname).slice(1).toLowerCase(); // "pdf"
    return {
      folder: "zulib/books",
      resource_type: "raw",
      format: ext,
      keep_original_extension: true,
      allowed_formats: ["pdf", "epub", "doc", "docx"]
    };
  }
});

/* Route each file to its existing Cloudinary storage */
var bookStorage = {
  _handleFile: function (req, file, cb) {
    var storage = file.fieldname === "cover"
      ? coverStorage
      : bookFileStorage;

    storage._handleFile(req, file, cb);
  },

  _removeFile: function (req, file, cb) {
    var storage = file.fieldname === "cover"
      ? coverStorage
      : bookFileStorage;

    storage._removeFile(req, file, cb);
  }
};

/* Process both fields in one multipart request */
var uploadBookFiles = multer({
  storage: bookStorage,

  limits: {
    fileSize: Math.max(
      env.upload.maxCoverSizeMb,
      env.upload.maxBookFileSizeMb
    ) * 1024 * 1024
  },

  fileFilter: function (req, file, cb) {
    if (file.fieldname === "cover") {
      if (!/^image\//.test(file.mimetype)) {
        return cb(ApiError.badRequest("Cover must be an image"));
      }

      return cb(null, true);
    }

    if (file.fieldname === "bookFile") {
      var allowed = [
        "application/pdf",
        "application/epub+zip",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ];

      if (allowed.indexOf(file.mimetype) === -1) {
        return cb(ApiError.badRequest(
          "Book file must be PDF, EPUB, DOC, or DOCX"
        ));
      }

      return cb(null, true);
    }

    return cb(ApiError.badRequest("Unexpected file field"));
  }

}).fields([
  { name: "cover", maxCount: 1 },
  { name: "bookFile", maxCount: 1 }
]);

module.exports = {
  cloudinary: cloudinary,
  uploadBookFiles: uploadBookFiles
};
