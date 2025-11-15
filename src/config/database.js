const mongoose = require("mongoose");

const connectionString =
  process.env.MONGODB_URI || "mongodb+srv://lokilabsdev_db_user:RSdszeDLb8zXPOIn@cluster0.phnwswa.mongodb.net/teamfans";

async function connectDatabase() {
  mongoose.set("strictQuery", true);
  await mongoose.connect(connectionString);
  console.log("Connected to MongoDB");
}

module.exports = { connectDatabase };

