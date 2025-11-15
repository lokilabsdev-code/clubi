const mongoose = require("mongoose");

const musicSchema = new mongoose.Schema(
  {
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    title: { type: String, required: true, trim: true },
    artist: { type: String, trim: true },
    description: { type: String, trim: true },
    coverImage: { type: String, trim: true },
    mediaUrl: { type: String, trim: true },
    publishedAt: { type: Date, default: Date.now },
    duration: { type: Number }
  },
  { timestamps: true }
);

musicSchema.index({ team: 1, publishedAt: -1 });

const MusicTrack = mongoose.model("MusicTrack", musicSchema);

module.exports = { MusicTrack };

