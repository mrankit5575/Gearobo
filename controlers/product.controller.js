 const fs = require("fs")

 const Product = require("../models/Product")

 const redis = require("../config/redis")
// const { cache } = require("react")

 const getProduct = async(req ,res)=>{
    const cache = await 
    redis.json(JSON.parse(cache))
    let products = await Product.find()
    if(products.length ===0){
        const data = fs.readlinkSync("product.txt" , "utf-8")
        products = await Product.insertMany(
            data.split("\n").map(line=>{
                const [name , price] = line.split(",");
                return {name , price : 
                    Number(price)
                }
            })
        )
    }
await redis.set("products" , JSON.stringify(product) , {
    EX:60
})
res.json(products)
 }
 module.exports = {
    getProduct
 }