const Order = require('../models/Order')
const socket =  require("../config/socket")

exports.checkout = async (req , res)=>{
    const order = await 
     Order.findById(req.body.orderId);
     order.status = Math.random() > 0.5 ? 
     "paid" : "failed";
      await order.save()
      socket.getIO().emit("Ordre_Status_updated"  , 
        {
            orderId: order._id ,
            status:order.status 
        }
      )
      res.json(orders)
}


 