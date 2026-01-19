const {createClient} = require("redis")

const redisClient = createClient({
    url:process.env.REDIS_URI
})

redisClient.connect();
redisClient.on("connect" , ()=>{
    console.log('redis is connect');
    
})

module.exports = redisClient ;