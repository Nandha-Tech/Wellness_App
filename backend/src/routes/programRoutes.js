const express = require("express");
const Program = require("../models/Program");
const UserProgram = require("../models/UserProgram");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");

const router = express.Router();

/**
 * POST /programs
 * Create a new wellness program (TRAINER or ADMIN only)
 */
router.post(
  "/",
  auth,
  allowRoles("TRAINER", "ADMIN"),
  async (req, res) => {
    try {
      const { name, description, level, durationMinutes } = req.body;
      if (!name) {
        return res.status(400).json({ message: "Program name is required" });
      }

      const program = await Program.create({
        name,
        description,
        level,
        durationMinutes
      });

      return res.status(201).json({ message: "Program created", program });
    } catch (err) {
      console.error("Create program error:", err.message);
      return res.status(500).json({ message: "Server error creating program" });
    }
  }
);

/**
 * GET /programs
 * Get all programs (for trainers/admins to see full catalog)
 */
router.get(
  "/",
  auth,
  allowRoles("TRAINER", "ADMIN"),
  async (_req, res) => {
    try {
      const programs = await Program.find().sort({ createdAt: -1 });
      return res.json(programs);
    } catch (err) {
      console.error("List programs error:", err.message);
      return res.status(500).json({ message: "Server error fetching programs" });
    }
  }
);

/**
 * POST /programs/assign
 * Assign an existing program to a specific user.
 */
router.post(
  "/assign",
  auth,
  allowRoles("TRAINER", "ADMIN"),
  async (req, res) => {
    try {
      const { userId, programId } = req.body;
      if (!userId || !programId) {
        return res.status(400).json({ message: "userId and programId are required" });
      }

      const assignment = await UserProgram.findOneAndUpdate(
        { userId, programId },
        { userId, programId },
        { upsert: true, new: true }
      );

      return res.status(201).json({
        message: "Program assigned to user",
        assignment
      });
    } catch (err) {
      console.error("Assign program error:", err.message);
      return res.status(500).json({ message: "Server error assigning program" });
    }
  }
);

/**
 * GET /programs/my
 * User can view only the programs assigned to them.
 */
router.get("/my", auth, async (req, res) => {
  try {
    const userId = req.user._id;

    const assignments = await UserProgram.find({ userId }).populate("programId");
    const programs = assignments.map((a) => a.programId);

    return res.json(programs);
  } catch (err) {
    console.error("Get my programs error:", err.message);
    return res.status(500).json({ message: "Server error fetching user programs" });
  }
});

module.exports = router;