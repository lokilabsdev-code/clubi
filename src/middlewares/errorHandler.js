const { ApiError } = require("../utils/apiError");

function notFoundHandler(_req, _res, next) {
  next(new ApiError(404, "Resource not found"));
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  const message = err.message || "Unexpected server error.";

  if (status >= 500) {
    console.error(err);
  }

  res.status(status).json({
    message,
    ...(err.metadata ? { details: err.metadata } : {})
  });
}

module.exports = { errorHandler, notFoundHandler };

