const express = require("express");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const User = require("../models/User");
const Program = require("../models/Program");
const Goal = require("../models/Goal");
const Message = require("../models/Message");

const router = express.Router();

/**
 * GET /admin/metrics
 * Simple platform-wide stats for the Admin dashboard.
 */
router.get("/metrics", auth, allowRoles("ADMIN"), async (_req, res) => {
  try {
    const [totalUsers, totalTrainers, totalPrograms, totalMessages, totalCompletedGoals] =
      await Promise.all([
        User.countDocuments({ role: "USER" }),
        User.countDocuments({ role: "TRAINER" }),
        Program.countDocuments(),
        Message.countDocuments(),
        Goal.countDocuments({ status: "COMPLETE" })
      ]);

    return res.json({
      totalUsers,
      totalTrainers,
      totalPrograms,
      totalMessages,
      totalCompletedGoals
    });
  } catch (err) {
    console.error("Admin metrics error:", err.message);
    return res.status(500).json({ message: "Server error fetching metrics" });
  }
});

module.exports = router;