const mongoose = require("mongoose")

const messageSchema = new mongoose.Schema({

    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "users"
    },

    senderId: {
        type: String,
        required: true
    },

    senderRole: {
        type: String,
        enum: ["admin", "user"],
        required: true
    },

    text: {
        type: String,
        required: true
    }

}, { timestamps: true })

const messageModel = mongoose.model("messages", messageSchema)

module.exports = messageModel