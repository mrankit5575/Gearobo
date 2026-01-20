 const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/product.routes");
const orderRoutes = require("./routes/order.routes");
const paymentRoutes = require("./routes/payment.routes");

 const app = express();

app.use(cors());
app.use(express.json());

app.use("/products/", productRoutes);
app.use("/order", orderRoutes);
app.use("/payment", paymentRoutes);


module.exports = app;
