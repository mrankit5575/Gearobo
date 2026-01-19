 const fs = require("fs");
const Product = require("../models/Product");
const redisClient = require("../config/redis");

const getProducts = async () => {
  const cached = await redisClient.get("products");
  if (cached) {
    return JSON.parse(cached);
  }

  // ✅ Windows + Linux safe line split
  const fileData = fs.readFileSync("products.txt", "utf-8");
  const lines = fileData
    .split(/\r?\n/)           // 🔥 MAIN FIX
    .map(line => line.trim())
    .filter(line => line.length > 0);

  const products = [];

  for (const line of lines) {
    const parts = line.split(",");

    if (parts.length !== 2) {
      throw new Error(`Invalid line format: ${line}`);
    }

    const name = parts[0].trim();
    const price = Number(parts[1].trim());

    if (!name || Number.isNaN(price)) {
      throw new Error(`Invalid product data: ${line}`);
    }

    products.push({ name, price });
  }

  await Product.deleteMany();
  await Product.insertMany(products);

  await redisClient.set("products", JSON.stringify(products), {
    EX: 60
  });

  return products;
};

module.exports = { getProducts };
