const router = require("express").Router();


const {
    createPlan,
    createSubcription
} = require("../controlers/paypal.controller")

router.post("paypal/plan/create" , 
    createPlan
)
 
module.exports = router 