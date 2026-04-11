const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  apiKey: String
});

module.exports = mongoose.model("User", UserSchema);
