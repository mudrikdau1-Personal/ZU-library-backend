"use strict";

var env = require("../config/env");

function stamp() {
  return new Date().toISOString();
}

module.exports = {
  info: function () {
    var args = Array.prototype.slice.call(arguments);
    console.log.apply(console, ["[INFO] " + stamp()].concat(args));
  },
  warn: function () {
    var args = Array.prototype.slice.call(arguments);
    console.warn.apply(console, ["[WARN] " + stamp()].concat(args));
  },
  error: function () {
    var args = Array.prototype.slice.call(arguments);
    console.error.apply(console, ["[ERROR] " + stamp()].concat(args));
  },
  debug: function () {
    if (!env.isDev) return;
    var args = Array.prototype.slice.call(arguments);
    console.log.apply(console, ["[DEBUG] " + stamp()].concat(args));
  }
};