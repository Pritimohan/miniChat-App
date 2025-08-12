import { log } from "console";
import express from "express";
import http from 'http'
import { join } from "path";
import { Server } from 'socket.io'


const app = express()
const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
        credentials: true
    }
})

io.on('connection', (socket) => {
  socket.on('join', (room) => {
    console.log(`User joined room: ${room}`);
    socket.join(room);
  });

  socket.on('typing', (room, user) => {
    socket.to(room).emit('typing', user);
  });

  socket.on('message', (msg) => {
    io.to(msg.room).emit('receive-message', msg);
  });


});

export { app, server, io }