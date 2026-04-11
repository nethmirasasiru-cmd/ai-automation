const mongoose = require("mongoose");

const AutomationSchema = new mongoose.Schema({
  trigger: String,   // e.g. "order"
  action: String     // e.g. "save_order"
});

module.exports = mongoose.model("Automation", AutomationSchema);
