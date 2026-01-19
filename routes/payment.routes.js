// const express = requrie("express")
const express = require("express")
const router = express.Router()
 const c = require("../controlers/payment.controller")


router.post("/payment/checkout"  , c.checkout)


module.exports = router