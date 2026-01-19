const fs = require("fs");
const Product = require("../models/Product");

const loadProducts = async () => {
  const data = fs.readFileSync("products.txt", "utf-8");
  const products = JSON.parse(data);
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Products Loaded");
};

module.exports = loadProducts;
