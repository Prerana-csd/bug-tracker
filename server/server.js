const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables before importing the app
dotenv.config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

// Connect to MongoDB, then start listening for requests
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
    process.exit(1);
  });
