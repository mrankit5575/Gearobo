 const express = require("express");
const {
  createOrder,
  getOrderById
} = require("../services/order.service");

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { userId, products } = req.body;
    const order = await createOrder(userId, products);
    res.json(order);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const order = await getOrderById(req.params.id);
    res.json(order);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
});

module.exports = router;
