require("dotenv").config();
const http  = require("http")

const app = require("./app")
const connectDB = require("./config/db")
const socket = require("./config/socket");
const Product = require("./models/Product");
// const { log } = require("c??onsole");

const server = http.createServer(app);
socket.init(server) ;

connectDB()

app.get("/" , (req , res)=>{
    res.send("application is running")
})


server.listen(process.env.PORT , ()=>{
    console.log('server is running');
    
})