// INITIALISING EXPRESS APP
import express from "express";
const app = express();

// INITIALISING ENVIRONMENTAL VARIABLES
import { ENV } from "./config/env.js";
const { PORT } = ENV;

// INITIALISING DATABASE
import { connectDB } from "./config/db.js";

app.get("/", (req, res) => {
  res.json({ message: "Server running!!!" });
});

const startServer = async () => {
  const conn = await connectDB();
  const startTime = new Date(Date.now());

  app.get("/status", (req, res) => {
    res.json({
      message: "running",
      startTime: startTime,
      database: conn.connection.host,
    });
  });

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}
      Check status at: http://localhost:${PORT}/status
      `);
  });
};

startServer();
