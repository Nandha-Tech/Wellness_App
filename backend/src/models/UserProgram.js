const mongoose = require("mongoose");

const userProgramSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    programId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Program",
      required: true
    }
  },
  { timestamps: true }
);

userProgramSchema.index({ userId: 1, programId: 1 }, { unique: true });

module.exports = mongoose.model("UserProgram", userProgramSchema);