 const express = require("express")
 const app = express()

 app.use(express.json())

 
 app.use(require("./routes/product.routes"))
 app.use(require("./routes/payment.routes"))
 app.use(require("./routes/order.routes"))


 module.exports = app