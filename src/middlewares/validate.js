const { ApiError } = require("../utils/apiError");

function validate(schema) {
  return (req, _res, next) => {
    const payload = {
      body: req.body,
      params: req.params,
      query: req.query
    };

    const { error, value } = schema.validate(payload, {
      abortEarly: false,
      allowUnknown: true,
      stripUnknown: true
    });

    if (error) {
      const details = error.details.map((detail) => detail.message);
      throw new ApiError(400, "Validation failed", { errors: details });
    }

    Object.assign(req, {
      body: value.body,
      params: value.params,
      query: value.query
    });

    return next();
  };
}

module.exports = { validate };

