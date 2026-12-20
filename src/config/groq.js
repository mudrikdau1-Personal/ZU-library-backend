"use strict";

var Groq = require("groq-sdk");
var env = require("./env");

var groq = new Groq({ apiKey: env.groq.apiKey });

module.exports = groq;