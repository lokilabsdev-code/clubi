const { Router } = require("express");
const { asyncHandler } = require("../utils/asyncHandler");
const { authenticate } = require("../middlewares/auth");
const { validate } = require("../middlewares/validate");
const controller = require("../controllers/profile.controller");
const { updateProfileSchema, changePasswordSchema } = require("../validators/profile.validator");
const { uploadAvatar } = require("../middlewares/upload");

const router = Router();

router.use(authenticate);

router.get("/me", asyncHandler(controller.getMe));
router.patch("/", validate(updateProfileSchema), asyncHandler(controller.updateMe));
router.patch("/password", validate(changePasswordSchema), asyncHandler(controller.changePassword));
router.post(
  "/avatar",
  uploadAvatar.single("avatar"),
  asyncHandler(controller.uploadAvatar)
);

module.exports = router;

