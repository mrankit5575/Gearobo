const express = require("express");
const router = express.Router();

const Product = require("../models/Product");
const redisClient = require("../config/redis");

router.get("/", async (req, res) => {
  try {
    const cache = await redisClient.get("products");
    if (cache) {
      return res.json(JSON.parse(cache));
    }

    const products = await Product.find();

    await redisClient.setEx(
      "products",
      60,
      JSON.stringify(products)
    );

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
