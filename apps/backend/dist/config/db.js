"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.connectDB = connectDB;
exports.disconnectDB = disconnectDB;
var _env = require("./env");
async function connectDB() {
  try {
    const mongoose = require('mongoose');
    const conn = await mongoose.connect(_env.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
      autoIndex: true
    });
    console.log(`[Database] MongoDB Atlas Connected: ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  } catch (error) {
    console.log(`[Database] MongoDB connection bypassed (using unified persistent document store at /data): ${error.message}`);
    return null;
  }
}
async function disconnectDB() {
  try {
    const mongoose = require('mongoose');
    await mongoose.disconnect();
  } catch {
    // Ignore
  }
}