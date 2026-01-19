 const express = require("express")
 const router = express.Router()


 const {getProduct} = require("../controlers/product.controller")

 router.get("/product"  , getProduct);
 module.exports = router
