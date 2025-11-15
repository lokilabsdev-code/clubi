const { verifyToken } = require("../utils/token");
const { ApiError } = require("../utils/apiError");
const { User } = require("../models");

async function authenticate(req, _res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Authentication token missing.");
    }

    const token = authHeader.replace("Bearer ", "").trim();

    const payload = verifyToken(token);
    const user = await User.findById(payload.sub);
    if (!user) {
      throw new ApiError(401, "User no longer exists.");
    }
    req.user = user;
    next();
  } catch (error) {
    next(error instanceof ApiError ? error : new ApiError(401, "Invalid or expired token."));
  }
}

module.exports = { authenticate };

