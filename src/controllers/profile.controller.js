const profileService = require("../services/profile.service");
const { ApiError } = require("../utils/apiError");

async function getMe(req, res) {
  const profile = await profileService.getProfile(req.user._id);
  res.json({ user: profile });
}

async function updateMe(req, res) {
  const profile = await profileService.updateProfile(req.user._id, req.body);
  res.json({ user: profile });
}

async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body;
  await profileService.changePassword(req.user._id, currentPassword, newPassword);
  res.json({ success: true });
}

async function uploadAvatar(req, res) {
  if (!req.file) {
    throw new ApiError(400, "Avatar file is required.");
  }

  const relativePath = `/uploads/images/${req.file.filename}`;
  const profile = await profileService.updateProfile(req.user._id, {
    avatarUrl: relativePath
  });

  res.status(201).json({ avatarUrl: relativePath, user: profile });
}

module.exports = {
  getMe,
  updateMe,
  changePassword,
  uploadAvatar
};

