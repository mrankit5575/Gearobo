 const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: { origin: "*" }
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
  });
};

const emitOrderUpdate = (data) => {
  io.emit("order_status_updated", data);
};

module.exports = { initSocket, emitOrderUpdate };
