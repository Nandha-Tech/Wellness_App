const express = require("express");
const Goal = require("../models/Goal");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * GET /goals/my
 * User: view their own goals.
 */
router.get("/my", auth, async (req, res) => {
  try {
    const goals = await Goal.find({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json(goals);
  } catch (err) {
    console.error("Get my goals error:", err.message);
    return res.status(500).json({ message: "Server error fetching goals" });
  }
});

/**
 * POST /goals
 * User: create a new personal goal.
 */
router.post("/", auth, async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Goal title is required" });
    }

    const goal = await Goal.create({
      userId: req.user._id,
      title
    });

    return res.status(201).json({ message: "Goal created", goal });
  } catch (err) {
    console.error("Create goal error:", err.message);
    return res.status(500).json({ message: "Server error creating goal" });
  }
});

/**
 * PATCH /goals/:id
 * User: update progress/status of their own goal.
 */
router.patch("/:id", auth, async (req, res) => {
  try {
    const { progress, status } = req.body;
    const goal = await Goal.findOne({ _id: req.params.id, userId: req.user._id });
    if (!goal) {
      return res.status(404).json({ message: "Goal not found" });
    }

    if (typeof progress === "number") {
      goal.progress = progress;
    }
    if (status) {
      goal.status = status;
    }

    await goal.save();
    return res.json({ message: "Goal updated", goal });
  } catch (err) {
    console.error("Update goal error:", err.message);
    return res.status(500).json({ message: "Server error updating goal" });
  }
});

/**
 * GET /goals/user/:userId
 * Trainer/Admin: view goals of a specific user.
 */
router.get(
  "/user/:userId",
  auth,
  allowRoles("TRAINER", "ADMIN"),
  async (req, res) => {
    try {
      const goals = await Goal.find({ userId: req.params.userId }).sort({ createdAt: -1 });
      return res.json(goals);
    } catch (err) {
      console.error("Get user goals error:", err.message);
      return res.status(500).json({ message: "Server error fetching user goals" });
    }
  }
);

module.exports = router;