const Joi = require("joi");

const passwordRegex = new RegExp("^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d!@#$%^&*()_+\\-=]{8,}$");

const objectIdSchema = Joi.string()
  .length(24)
  .hex()
  .messages({
    "string.length": "Invalid identifier format.",
    "string.hex": "Invalid identifier format."
  });

const registerSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(2).max(120).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
      .regex(passwordRegex)
      .message("Password must be at least 8 characters and include letters and numbers.")
      .required(),
    teamId: objectIdSchema.optional()
  }).required(),
  params: Joi.object().unknown(true),
  query: Joi.object().unknown(true)
});

const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(8).required()
  }).required(),
  params: Joi.object().unknown(true),
  query: Joi.object().unknown(true)
});

module.exports = {
  registerSchema,
  loginSchema
};

