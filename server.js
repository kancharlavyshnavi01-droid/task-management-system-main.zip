
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
connectDB();

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Task Management API is Running"
  });
});

// Task Routes
app.use("/api/tasks", require("./routes/taskRoutes"));

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
