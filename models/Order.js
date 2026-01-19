 const mongoose = require("mongoose")

 const OrderSchema = new mongoose.Schema({
    userId : String ,
    product:[
       {
         productId : mongoose.Schema.Types.ObjectId ,
        qty:Number
       }
    ],
    amount : Number ,
    status:{
        type:String , 
        enum : ["pending " , 'paid'  , 'failed'],
        dafault:"pending"
    }
 })


 module.exports = mongoose.model("order" , OrderSchema)