 const express  = require("express")
 const router = express.Router()


 const c = require("../controlers/order.controller")

 router.post("/order/create"  ,
    c.createOrder
 )
router.get("/order/:id" , c.getOrder)

module.exports = router