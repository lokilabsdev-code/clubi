const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    favoriteTeam: { type: mongoose.Schema.Types.ObjectId, ref: "Team" },
    avatarUrl: {
      type: String,
      trim: true,
      default:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
    }
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = function comparePassword(password) {
  return bcrypt.compare(password, this.passwordHash);
};

userSchema.methods.toProfileJSON = function toProfileJSON() {
  return {
    _id: this._id,
    name: this.name,
    email: this.email,
    favoriteTeam:
      this.favoriteTeam && typeof this.favoriteTeam === "object" && "_id" in this.favoriteTeam
        ? this.favoriteTeam._id
        : this.favoriteTeam,
    avatarUrl: this.avatarUrl
  };
};

const User = mongoose.model("User", userSchema);

module.exports = { User };

