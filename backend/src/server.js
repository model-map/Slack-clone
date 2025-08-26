// INITIALISING EXPRESS APP
import express from "express";
const app = express();

// INITIALISING ENVIRONMENTAL VARIABLES
import { configDotenv } from "dotenv";
import { ENV } from "./config/env.js";
const { PORT } = ENV;

app.get("/", (req, res) => {
  res.json({ message: "Server running!!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
