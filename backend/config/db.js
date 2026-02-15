const mongoose = require("mongoose");

const mongoUrl = process.env.MongoUrl;

mongoose.connect(mongoUrl);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("Database Connected Successfully");
});

db.on("disconnected", () => {
  console.log("Database Disconnected");
});

db.on("error", (err) => {
  console.log("Database Connection Error:", err);
});

module.exports = db;
