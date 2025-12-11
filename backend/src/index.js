require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const programRoutes = require("./routes/programRoutes");
const goalRoutes = require("./routes/goalRoutes");
const messageRoutes = require("./routes/messageRoutes");
const adminRoutes = require("./routes/adminRoutes");
const adminHelpers = require("./routes/adminHelpers");

const app = express();

// Basic middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Health check
app.get("/", (_req, res) => {
  res.send("Lernevo Wellness API is running");
});

// Route mounts
app.use("/auth", authRoutes);
app.use("/programs", programRoutes);
app.use("/goals", goalRoutes);
app.use("/messages", messageRoutes);
app.use("/admin", adminRoutes);
app.use("/admin", adminHelpers);

// Global error handler (simple version)
app.use((err, _req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ message: "Something went wrong on the server" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 Server listening on port ${PORT}`);
  });
});