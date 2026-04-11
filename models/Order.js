const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  name: String,
  product: String,
  phone: String,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Order", OrderSchema);
