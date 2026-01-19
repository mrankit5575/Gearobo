 const express = require("express");
const { paypal, client } = require("../config/paypal");
const Order = require("../models/Order");

const router = express.Router();

// 1️⃣ Create PayPal Order
router.post("/paypal/create", async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: "CAPTURE",
    purchase_units: [
      {
        reference_id: orderId,
        amount: {
          currency_code: "USD",
          value: (order.amount / 83).toFixed(2) // INR → USD approx
        }
      }
    ]
  });

  const response = await client.execute(request);
  res.json(response.result);
});


// 2️⃣ Capture Payment
router.post("/paypal/capture", async (req, res) => {
  const { paypalOrderId } = req.body;

  const request = new paypal.orders.OrdersCaptureRequest(paypalOrderId);
  request.requestBody({});

  const capture = await client.execute(request);

  const referenceId =
    capture.result.purchase_units[0].reference_id;

  await Order.findByIdAndUpdate(referenceId, {
    status: "paid"
  });

  res.json({
    message: "Payment successful",
    status: "paid"
  });
});

module.exports = router;
