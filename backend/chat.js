const express = require('express');
const { createServer } = require('node:http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
const server = createServer(app);

// enable CORS for React frontend (localhost:5173 or 3001)
app.use(cors({ origin: "*", methods: ["GET", "POST"] }));

// create Socket.IO server
const io = new Server(server, {
  cors: {
    origin: "*",  // you can replace "*" with "http://localhost:5173" access any server
    methods: ["GET", "POST"],
  },
});

const path = require("path");
app.use(express.static(path.join(__dirname, "build")));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "build", "index.html"));
});

// socket events
io.on('connection', (socket) => {
  console.log(' A user connected');

  socket.on('disconnect', () => {
    console.log(' User disconnected');
  });

  socket.on('chat', (msg) => {
    console.log(msg);
    //recive message 
    io.emit('chat', msg);//send message
  });
});

// start server
server.listen(3000, () => {
  console.log('🚀 Server running ');
});
