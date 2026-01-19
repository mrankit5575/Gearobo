 const express = require("express");
const fs = require("fs");
const Product = require("../models/Product");
const redisClient = require("../config/redis");

const router = express.Router();

router.get("/", async (req, res) => {
  const cache = await redisClient.get("products");
  if (cache) {
    return res.json(JSON.parse(cache));
  }

  const products = [];
  const data = fs.readFileSync("products.txt", "utf-8").split("\n");

  for (let line of data) {
    const [name, price] = line.split(",");
    products.push({ name, price: Number(price) });
  }

  await Product.deleteMany();
  await Product.insertMany(products);

  await redisClient.set("products", JSON.stringify(products));

  res.json(products);
});

module.exports = router;
