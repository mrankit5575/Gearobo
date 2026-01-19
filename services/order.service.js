 const Order = require("../models/Order");
const Product = require("../models/Product");

const createOrder = async (userId, products) => {
  if (!Array.isArray(products)) {
    throw new Error("products must be an array");
  }

  let amount = 0;

  for (const item of products) {
    const product = await Product.findById(item.productId);
    if (!product) {
      throw new Error("Product not found");
    }
    amount += product.price * item.qty;
  }

  return await Order.create({
    userId,
    products,
    amount,
    status: "pending"
  });
};

const getOrderById = async (id) => {
  return await Order.findById(id);
};

module.exports = {
  createOrder,
  getOrderById   
};
