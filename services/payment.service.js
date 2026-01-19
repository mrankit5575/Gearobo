const Order = require("../models/Order");
const { emitOrderUpdate } = require("../config/socket");

const processPayment = async (orderId) => {
  const order = await Order.findById(orderId);
  if (!order) throw new Error("Order not found");

  const success = Math.random() > 0.5;
  order.status = success ? "paid" : "failed";
  await order.save();

  if (success) {
    emitOrderUpdate({
      orderId: order._id,
      status: "paid"
    });
  }

  return { success, status: order.status };
};

module.exports = { processPayment };
