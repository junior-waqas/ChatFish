import { Server } from "socket.io";

import http from "http"

import express from "express";

const app = express () 

const server = http.createServer(app)

const io = new Server(server,{
    cors:{
        origin:["http://localhost:5173"]
    }
})

// used to store online user 
const userSocketMap = {} // {userId: socketId}

io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId
    console.log("🔗 New socket connected:", socket.id, "for userId:", userId)

    if (userId) userSocketMap[userId] = socket.id

    console.log("Current map:", userSocketMap)
    io.emit("getOnlineUsers", Object.keys(userSocketMap))

    socket.on("disconnect", () => {
        console.log("❌ Disconnected:", socket.id, "for userId:", userId)
        delete userSocketMap[userId]
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
})


export function getRceiverSocketId (userId)  {
    // use the key to retrieve the socket id
    return userSocketMap[userId]
}

export {io, app, server}