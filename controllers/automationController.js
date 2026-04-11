const Automation = require("../models/Automation");
const Order = require("../models/Order");

exports.createAutomation = async (req, res) => {
  try {
    const newAutomation = new Automation(req.body);
    await newAutomation.save();
    res.json({ message: "Automation saved ✅" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAutomations = async (req, res) => {
  try {
    const automations = await Automation.find();
    res.json(automations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.handleAutomation = async (message, userData) => {

  const automations = await Automation.find();
  // Sort rules by trigger length descending so specific triggers (like 'cancel') beat broad ones (like 'order')
  automations.sort((a, b) => b.trigger.length - a.trigger.length);

  for (let rule of automations) {
    const triggerRegex = new RegExp(`\\b${rule.trigger}\\b`, "i");
    if (triggerRegex.test(message)) {

      if (rule.action === "save_order") {
        await Order.create({
          name: userData.name || "Unknown",
          product: "T-Shirt",
          phone: userData.phone || "N/A"
        });
        return "Order saved ✅";
      } else if (rule.action === "alert_admin") {
        return "I'll connect you with a human agent shortly! 👨‍💻";
      } else if (rule.action === "check_status") {
        if (userData.phone) {
          const order = await Order.findOne({ phone: userData.phone }).sort({ _id: -1 });
          if (order) return `Your order status is: ${order.status}`;
          return "I couldn't find an order associated with your phone number.";
        }
        return "Please provide your phone number to check your order status.";
      } else if (rule.action === "cancel_order") {
        if (userData.phone) {
          const order = await Order.findOneAndUpdate(
            { phone: userData.phone, status: "pending" },
            { status: "cancelled" },
            { new: true }
          ).sort({ _id: -1 });
          if (order) return "Your order has been successfully cancelled 🚫";
          return "I couldn't find a pending order to cancel under this phone number.";
        }
        return "Please provide your phone number to cancel your order.";
      } else if (rule.action === "reply_price") {
        return "Price is Rs.2000";
      }

    }
  }

  return null;
};
