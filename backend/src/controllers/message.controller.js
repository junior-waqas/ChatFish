import cloudinary from "../lib/cloudinary.js"
import Message from "../models/message.model.js"
import User from "../models/user.model.js"
import { getRceiverSocketId, io } from "../lib/socket.js"

export const getUsersForSidebar = async (req, res) => {
    console.log("getuser for siebar called")
    try {
        const loggedInUserId = req.user._id

        const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password")

        res.status(200).json(filteredUsers)
    } catch (error) {
        console.error("Eror in getUsersforsidebar", error.message)
        res.status(500).json({ error: "internal server error" })
    }
}


export const getMessages = async (req, res) => {
    try {
        const { id: userToChatId } = req.params

        const myId = req.user._id

        //find all messages 
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId }, // wheere sender is you and reciever is the id whom you clicked on 
                { senderId: userToChatId, receiverId: myId } // where sender is the clicked perosn and recevier is you 
            ]
        })
        res.status(200).json(messages)
    } catch (error) {
        console.error("Eror in getUsersforsidebar", error.message)
        res.status(500).json({ error: "internal server error" })
    }
}

export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body
        const { id: receiverId } = req.params
        const senderId = req.user._id

        let imageUrl
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image)
            imageUrl = uploadResponse.secure_url
        }

        //DEFINING NEW MESSAGE
        const newMesage = new Message({
            senderId: senderId,
            receiverId: receiverId,
            text,
            image: imageUrl
        })

        await newMesage.save()
        res.status(201).json(newMesage)
        //realtime message functionality 
        const receiverSocketId = getRceiverSocketId(receiverId)
        console.log("reciever socket id is :",receiverSocketId)

        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage",newMesage)
           console.log("the receiver was sent this message ",newMesage)
        }

    } catch (error) {

        console.error("Eror in send message", error.message)
        res.status(500).json({ error: "internal server error" })
    }
}