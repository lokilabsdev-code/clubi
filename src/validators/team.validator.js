const Joi = require("joi");

const objectIdSchema = Joi.string()
  .length(24)
  .hex()
  .required()
  .messages({
    "string.length": "Invalid identifier format.",
    "string.hex": "Invalid identifier format."
  });

const supporterSchema = Joi.object({
  params: Joi.object({
    teamId: objectIdSchema
  }).required(),
  body: Joi.object().unknown(true),
  query: Joi.object().unknown(true)
});

const teamContentSchema = Joi.object({
  params: Joi.object({
    teamId: objectIdSchema
  }).required(),
  query: Joi.object().unknown(true),
  body: Joi.object().unknown(true)
});

module.exports = {
  supporterSchema,
  teamContentSchema
};

