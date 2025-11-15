const Joi = require("joi");

const passwordRegex = new RegExp("^(?=.*[A-Za-z])(?=.*\\d)[A-Za-z\\d!@#$%^&*()_+\\-=]{8,}$");

const updateProfileSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().min(2).max(120),
    avatarUrl: Joi.string().uri().allow("").optional()
  })
    .or("name", "avatarUrl")
    .messages({ "object.missing": "Provide at least one field to update." }),
  params: Joi.object().unknown(true),
  query: Joi.object().unknown(true)
});

const changePasswordSchema = Joi.object({
  body: Joi.object({
    currentPassword: Joi.string().required(),
    newPassword: Joi.string()
      .regex(passwordRegex)
      .message("Password must be at least 8 characters and include letters and numbers.")
      .required()
  }).required(),
  params: Joi.object().unknown(true),
  query: Joi.object().unknown(true)
});

module.exports = {
  updateProfileSchema,
  changePasswordSchema
};

