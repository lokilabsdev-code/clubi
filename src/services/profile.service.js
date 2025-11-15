const bcrypt = require("bcryptjs");
const { User } = require("../models");
const { ApiError } = require("../utils/apiError");

async function getProfile(userId) {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found.");
  }
  return user.toProfileJSON();
}

async function updateProfile(userId, updates) {
  const allowedUpdates = {};

  if (typeof updates.name === "string") {
    allowedUpdates.name = updates.name.trim();
  }

  if (typeof updates.avatarUrl === "string") {
    allowedUpdates.avatarUrl = updates.avatarUrl.trim();
  }

  const user = await User.findByIdAndUpdate(userId, allowedUpdates, {
    new: true,
    runValidators: true
  });

  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  return user.toProfileJSON();
}

async function changePassword(userId, currentPassword, newPassword) {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, "User not found.");
  }

  const isValid = await user.comparePassword(currentPassword);
  if (!isValid) {
    throw new ApiError(400, "Current password is incorrect.");
  }

  user.passwordHash = await bcrypt.hash(newPassword, 12);
  await user.save();

  return { success: true };
}

module.exports = {
  getProfile,
  updateProfile,
  changePassword
};

