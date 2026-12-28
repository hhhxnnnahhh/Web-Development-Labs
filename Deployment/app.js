const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "*",
  })
);

app.get("/", (req, res) => {
  res.json({ message: "CSE343 Lab 10 API is running" });
});

app.get("/api/health", (req, res) => {
  const dbState = mongoose.connection.readyState;
  res.json({
    status: "ok",
    database: dbState === 1 ? "connected" : "disconnected",
  });
});

module.exports = app;
