require("dotenv").config();
const express = require("express")
const cors = require("cors")
const router = require("./router/router.jsx")
const dbconn = require("./db/dbconn.jsx")

const jwt = require("jsonwebtoken")

const messageModel = require("./models/messageModel.jsx")


const app = express()

dbconn()

app.use(cors())
app.use(express.json())


app.use("/api/user",router)
app.use("/api/admin",router)
app.use("/api/products",router)


app.use("/",(req,res)=>{
    res.send("Response from Server")
})

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174"
]

const http = require("http")

const server = http.createServer(app)

const socket = require("socket.io")

const io = socket(server,{
    cors : {
        origin : allowedOrigins,
        methods : ["GET","POST"]
    }
})

const JWT_SECRET = "JWT_SECRET"

// Authenticate Socket Connection

io.use((socket,next)=>{
    const token = socket.handshake.auth.token 
    if(!token){
        return next(new Error("Authentication Required"))
    } 
    try{
        const decoded = jwt.verify(token,JWT_SECRET)
        console.log("Decoded", decoded)

        socket.userId = decoded.id
        socket.userRole = decoded.role

        next()

    }catch(err){
        console.log(err)
        return next(new Error("Invalid Token"))
    }
})

io.on("connection",(socket)=>{
    // user join room
    socket.on("joinChat", async ({ userId }, callback) => {
    try {

        if (socket.userRole !== "admin" && socket.userId !== userId) {
            return callback?.({
                success: false,
                message: "Unauthorized"
            })
        }

        const roomId = `chat:${userId}`

        socket.join(roomId)

        console.log(socket.userRole, "Joined Room", roomId)

        // Fetch previous conversation messages
        const previousMessages = await messageModel.find({
            userId: userId
        }).sort({ createdAt: 1 })

        callback?.({
            success: true,
            messages: previousMessages
        })

    } catch (err) {
        console.log("Join Chat Error:", err)

        callback?.({
            success: false,
            message: "Unable to load messages"
        })
    }
})

    // send Message
    socket.on("sendMessage", async ({ userId, text }, callback) => {
        try {


            if (socket.userRole !== "admin" && socket.userId !== userId) {
                return callback?.({
                    success: false,
                    message: "Unauthorized"
                })
            }


            const newMessage = await messageModel.create({
                userId: userId,
                senderId: String(socket.userId),
                senderRole: socket.userRole,
                text: text.trim()
            })

            const roomId = `chat:${userId}`

            io.to(roomId).emit("newMessage", newMessage)

            if (socket.userRole === "user") {
                io.to("admin:inbox").emit("newChatMessage", newMessage)
            }

            callback?.({
                success: true,
                message: "Message sent successfully"
            })

        } catch (err) {
            callback?.({
                success: false,
                message: err.message
            })
        }
    })

    socket.on("joinAdminInbox",()=>{
        if(socket.userRole !== "admin"){
            return;
        }
        socket.join("admin:inbox")
    })

    socket.on("disconnect",()=>{
        console.log("Disconnected")
    })

})







server.listen(5000,()=>{
    console.log("Server Running")
})