const mongoose = require("mongoose");

const newsSchema = new mongoose.Schema(
  {
    team: { type: mongoose.Schema.Types.ObjectId, ref: "Team", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    coverImage: { type: String, trim: true },
    linkUrl: { type: String, trim: true },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

newsSchema.index({ team: 1, publishedAt: -1 });

const NewsArticle = mongoose.model("NewsArticle", newsSchema);

module.exports = { NewsArticle };

