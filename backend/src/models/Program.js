const mongoose = require("mongoose");

const programSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, default: "" },
    level: { type: String, default: "Beginner" },
    durationMinutes: { type: Number, default: 30 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Program", programSchema);