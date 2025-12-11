const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    progress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    status: {
      type: String,
      enum: ["TO_DO", "IN_PROGRESS", "COMPLETE"],
      default: "TO_DO"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Goal", goalSchema);