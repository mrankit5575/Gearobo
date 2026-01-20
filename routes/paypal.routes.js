const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Order = require("../models/Order");

const checkoutNodeJssdk = require("@paypal/checkout-server-sdk");
const { client } = require("../config/paypal");
 
router.post("/paypal/verify", async (req, res) => {
  const { mongoId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(mongoId)) {
    return res.status(400).json({ message: "Invalid mongoId" });
  }

  const order = await Order.findById(mongoId);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json({
    message: "Order FOUND ",
    mongoId: order._id,
    orderId: order.orderId,
    amount: order.amount
  });
});
 
router.post("/paypal/create", async (req, res) => {
  const { mongoId } = req.body;

  if (!mongoose.Types.ObjectId.isValid(mongoId)) {
    return res.status(400).json({ message: "Invalid mongoId" });
  }

  const order = await Order.findById(mongoId);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

   const request = new checkoutNodeJssdk.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        reference_id: mongoId,
        amount: {
          currency_code: "USD",
          value: (order.amount / 83).toFixed(2)
        }
      }
    ]
  });

  const response = await client.execute(request);

  const approveLink = response.result.links.find(
    (l) => l.rel === "approve"
  );

  res.json({
    paypalOrderId: response.result.id,
    approveLink: approveLink.href
  });
});

module.exports = router;
