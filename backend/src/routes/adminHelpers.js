const express = require("express");
const auth = require("../middleware/authMiddleware");
const { allowRoles } = require("../middleware/roleMiddleware");
const User = require("../models/User");

const router = express.Router();

/**
 * GET /admin/mock-users
 * Helper endpoint: list all USER accounts (used as 'clients' in the trainer dashboard).
 * In a real system you'd filter only users actually assigned to this trainer.
 */
router.get("/mock-users", auth, allowRoles("TRAINER", "ADMIN"), async (_req, res) => {
  const users = await User.find({ role: "USER" }).select("-passwordHash");
  res.json(users);
});

/**
 * GET /admin/mock-users-and-trainers
 * Helper endpoint so the Messages screen can find potential chat partners on both sides.
 */
router.get("/mock-users-and-trainers", auth, async (_req, res) => {
  const [users, trainers] = await Promise.all([
    User.find({ role: "USER" }).select("-passwordHash"),
    User.find({ role: "TRAINER" }).select("-passwordHash")
  ]);
  res.json({ users, trainers });
});

module.exports = router;