const mongoose = require("mongoose");
const { Team, Supporter, User, NewsArticle, MusicTrack } = require("../models");
const { ApiError } = require("../utils/apiError");

async function listTeams() {
  return Team.find().lean();
}

async function resolveTeam(teamId) {
  if (!mongoose.Types.ObjectId.isValid(teamId)) {
    throw new ApiError(400, "Invalid team id.");
  }
  const team = await Team.findById(teamId);
  if (!team) {
    throw new ApiError(404, "Team not found.");
  }
  return team;
}

async function joinTeam(teamId, userId) {
  const [team, user] = await Promise.all([resolveTeam(teamId), User.findById(userId)]);

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const supporter = await Supporter.findOneAndUpdate(
    { user: user._id, team: team._id },
    {},
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  if (!user.favoriteTeam || !user.favoriteTeam.equals(team._id)) {
    user.favoriteTeam = team._id;
    await user.save();
  }

  await user.populate("favoriteTeam");

  return {
    supporterId: supporter._id,
    teamId: team._id,
    user: user.toProfileJSON(),
    theme: team.theme
  };
}

async function getTeamContent(teamId) {
  const team = await resolveTeam(teamId);

  const [news, music] = await Promise.all([
    NewsArticle.find({ team: team._id }).sort({ publishedAt: -1 }).lean(),
    MusicTrack.find({ team: team._id }).sort({ publishedAt: -1 }).lean()
  ]);

  return {
    team,
    news,
    music
  };
}

module.exports = {
  listTeams,
  joinTeam,
  getTeamContent
};

