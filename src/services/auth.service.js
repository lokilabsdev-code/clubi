const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const { User, Team, Supporter } = require("../models");
const { ApiError } = require("../utils/apiError");
const { signToken } = require("../utils/token");

async function resolveTeam(teamId) {
  if (!teamId) return null;
  if (!mongoose.Types.ObjectId.isValid(teamId)) {
    throw new ApiError(400, "Invalid team identifier.");
  }
  const team = await Team.findById(teamId);
  if (!team) {
    throw new ApiError(404, "Selected team not found.");
  }
  return team;
}

async function registerUser({ name, email, password, teamId }) {
  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({ email: normalizedEmail });
  if (existingUser) {
    throw new ApiError(409, "An account already exists with this email address.");
  }

  const [passwordHash, team] = await Promise.all([
    bcrypt.hash(password, 12),
    resolveTeam(teamId)
  ]);

  const user = await User.create({
    name,
    email: normalizedEmail,
    passwordHash,
    ...(team ? { favoriteTeam: team._id } : {})
  });

  if (team) {
    await Supporter.findOneAndUpdate(
      { user: user._id, team: team._id },
      {},
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );
  }

  const token = signToken({ sub: user._id.toString() });

  const teamPayload = team
    ? {
        _id: team._id,
        name: team.name,
        logoUrl: team.logoUrl,
        theme: team.theme
      }
    : null;

  return {
    user: user.toProfileJSON(),
    token,
    team: teamPayload,
    theme: team?.theme
  };
}

async function authenticateUser({ email, password }) {
  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({ email: normalizedEmail }).populate("favoriteTeam");
  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isValid = await user.comparePassword(password);
  if (!isValid) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = signToken({ sub: user._id.toString() });
  const profile = user.toProfileJSON();

  let team = null;
  if (user.favoriteTeam && typeof user.favoriteTeam === "object") {
    team = {
      _id: user.favoriteTeam._id,
      name: user.favoriteTeam.name,
      logoUrl: user.favoriteTeam.logoUrl,
      theme: user.favoriteTeam.theme
    };
  }

  return {
    user: profile,
    token,
    team,
    theme: team?.theme
  };
}

module.exports = {
  registerUser,
  authenticateUser
};

