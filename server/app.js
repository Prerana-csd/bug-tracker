const express = require("express");
const cors = require("cors");
const bugRoutes = require("./routes/bugRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// Allow requests from the React frontend (different port during development)
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Simple health-check route
app.get("/", (req, res) => {
  res.json({ message: "Bug Tracker API is running" });
});

// Bug tracker API routes
app.use("/api/bugs", bugRoutes);

// Handle unknown routes and errors
app.use(notFound);
app.use(errorHandler);

module.exports = app;
