const mongoose = require("mongoose");

const supporterSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true }
  },
  { timestamps: true }
);

supporterSchema.index({ user: 1, team: 1 }, { unique: true });

const Supporter = mongoose.model("Supporter", supporterSchema);

module.exports = { Supporter };

