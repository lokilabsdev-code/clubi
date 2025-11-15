const teamService = require("../services/team.service");

async function getTeams(_req, res) {
  const teams = await teamService.listTeams();
  res.json({ teams });
}

async function registerSupporter(req, res) {
  const { teamId } = req.params;
  const result = await teamService.joinTeam(teamId, req.user._id);
  res.status(201).json(result);
}

async function getTeamContent(req, res) {
  const { teamId } = req.params;
  const result = await teamService.getTeamContent(teamId);
  const baseUrl =
    process.env.MEDIA_BASE_URL || `${req.protocol}://${req.get("host") || "localhost"}`;

  const toAbsoluteUrl = (value) => {
    if (!value) return value;
    if (/^https?:/i.test(value)) return value;
    return `${baseUrl}${value.startsWith("/") ? "" : "/"}${value}`;
  };

  const music = Array.isArray(result.music)
    ? result.music.map((track) => ({
        ...track,
        mediaUrl: toAbsoluteUrl(track.mediaUrl)
      }))
    : [];

  res.json({ ...result, music });
}

module.exports = {
  getTeams,
  registerSupporter,
  getTeamContent
};

