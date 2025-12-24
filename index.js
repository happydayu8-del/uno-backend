import express from "express";
import http from "http";
import { Server } from "socket.io";

console.log("Starting UNO backend...");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("UNO backend running on port", PORT);
});
