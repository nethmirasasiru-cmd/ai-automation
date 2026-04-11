const Message = require("../models/Message");
const { handleAutomation } = require("./automationController");

exports.handleMessage = async (req, res) => {
  const { message, userData = {} } = req.body;

  const automationReply = await handleAutomation(message, userData);

  if (automationReply) {
    return res.json({ reply: automationReply });
  }

  let reply = "";

  if (message.includes("price")) {
    reply = "T-Shirt is Rs.2000";
  } else {
    reply = "Hello 👋";
  }

  // Save chat
  await Message.create({
    user: "customer",
    message,
    reply
  });

  res.json({ reply });
};
