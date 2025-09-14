import express from "express"
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"
import dotenv from "dotenv"
import { connectDb } from "./lib/db.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import { app,server} from "./lib/socket.js"

import path from "path"
const __dirname = path.resolve() 


dotenv.config()
 app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
 }))
app.use(express.json())
app.use(cookieParser())

if(process.env.NODE_ENV==="production"){
    app.use(express.static(path.join(__dirname,"../frontend/dist")))
}

app.use("/api/auth",authRoutes)
app.use("/api/messages",messageRoutes)
const port = process.env.PORT

server.listen(port, ()=>{
    console.log("server started on port ",port)
    connectDb()
})