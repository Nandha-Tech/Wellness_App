const express = require("express");
const auth = require("../middleware/authMiddleware");
const Message = require("../models/Message");

const router = express.Router();

/**
 * POST /messages
 * Send a message from authenticated user to receiverId.
 */
router.post("/", auth, async (req, res) => {
  try {
    const { receiverId, text } = req.body;
    if (!receiverId || !text) {
      return res.status(400).json({ message: "receiverId and text are required" });
    }

    const msg = await Message.create({
      senderId: req.user._id,
      receiverId,
      text
    });

    return res.status(201).json({ message: "Message sent", messageObj: msg });
  } catch (err) {
    console.error("Send message error:", err.message);
    return res.status(500).json({ message: "Server error sending message" });
  }
});

/**
 * GET /messages/conversation/:otherUserId
 * Retrieve ordered conversation between current user and otherUserId.
 */
router.get("/conversation/:otherUserId", auth, async (req, res) => {
  try {
    const otherUserId = req.params.otherUserId;
    const userId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: userId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: userId }
      ]
    }).sort({ createdAt: 1 });

    return res.json(messages);
  } catch (err) {
    console.error("Get conversation error:", err.message);
    return res.status(500).json({ message: "Server error fetching conversation" });
  }
});

module.exports = router;