const Order = require("../models/Order");

exports.createOrder = async (req, res) => {
  const newOrder = new Order(req.body);
  await newOrder.save();

  res.json({ message: "Order saved ✅" });
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
};
