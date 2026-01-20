const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Order = require("../models/Order");

const checkoutNodeJssdk = require("@paypal/checkout-server-sdk");
const { client } = require("../config/paypal");

router.post("/paypal/create", async (req, res) => {
  try {
    console.log("PAYPAL CREATE ROUTE HIT");  

    const { mongoId } = req.body;

    if (!mongoose.Types.ObjectId.isValid(mongoId)) {
      return res.status(400).json({ message: "Invalid mongoId" });
    }

    const order = await Order.findById(mongoId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    console.log("ORDER FOUND, AMOUNT:", order.amount);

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

    console.log("PAYPAL RESPONSE:", response.result);

    const approveLink = response.result.links.find(
      (l) => l.rel === "approve"
    );

    res.json({
      paypalOrderId: response.result.id,
      approveLink: approveLink.href
    });
  } catch (err) {
    console.error(" PAYPAL ERROR:", err);
    res.status(500).json({
      message: "PayPal error",
      error: err.message
    });
  }
});

module.exports = router;
