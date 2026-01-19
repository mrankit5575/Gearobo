const Order = require("../models/Order")

const Product = require("../models/Product")



exports.createOrder = async (req ,res)=>{
    const {userId , product } = req.body ;
    let amount = 0 
    for (let p of Product){
        const prod = await 
        product.findById(p.productId)
        amount += prod.price * p.qty
    }
    const order = await 
    order.create({
        userId , product , amount
    })
    res.json(order)
}

exports.getOrder = async (req ,res)=>{
res.json(await
    Order.findById(req.parms.id)
)
}