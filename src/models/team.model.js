const mongoose = require("mongoose");

const themeSchema = new mongoose.Schema(
  {
    primary: { type: String, required: true },
    secondary: { type: String, required: true },
    background: { type: String, required: true },
    surface: { type: String, required: true },
    text: { type: String, required: true },
    accent: { type: String, required: true },
    bannerImage: { type: String, required: true }
  },
  { _id: false }
);

const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    logoUrl: { type: String, required: true, trim: true },
    theme: { type: themeSchema, required: true }
  },
  { timestamps: true }
);

teamSchema.index({ name: 1 }, { unique: true });

const Team = mongoose.model("Team", teamSchema);

module.exports = { Team, themeSchema };

