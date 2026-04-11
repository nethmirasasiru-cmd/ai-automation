const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  user: String,
  message: String,
  reply: String
});

module.exports = mongoose.model("Message", MessageSchema);
