const { Router } = require("express");
const { asyncHandler } = require("../utils/asyncHandler");
const { validate } = require("../middlewares/validate");
const controller = require("../controllers/auth.controller");
const { registerSchema, loginSchema } = require("../validators/auth.validator");

const router = Router();

router.post("/register", validate(registerSchema), asyncHandler(controller.register));
router.post("/login", validate(loginSchema), asyncHandler(controller.login));

module.exports = router;

