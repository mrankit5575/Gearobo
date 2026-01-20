const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

router.post("/create", async (req, res) => {
  const { userId, products, amount } = req.body;

  const order = await Order.create({
    orderId: "ORD-" + Date.now(),   
    userId,
    products,
    amount,
    status: "pending"
  });

   res.status(201).json({
    mongoId: order._id,        
    orderId: order.orderId,    
    status: order.status
  });
});

module.exports = router;
