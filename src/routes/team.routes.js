const { Router } = require("express");
const { asyncHandler } = require("../utils/asyncHandler");
const { authenticate } = require("../middlewares/auth");
const { validate } = require("../middlewares/validate");
const controller = require("../controllers/team.controller");
const { supporterSchema, teamContentSchema } = require("../validators/team.validator");

const router = Router();

router.get("/", asyncHandler(controller.getTeams));

router.post(
  "/:teamId/supporters",
  authenticate,
  validate(supporterSchema),
  asyncHandler(controller.registerSupporter)
);

router.get(
  "/:teamId/content",
  authenticate,
  validate(teamContentSchema),
  asyncHandler(controller.getTeamContent)
);

module.exports = router;

