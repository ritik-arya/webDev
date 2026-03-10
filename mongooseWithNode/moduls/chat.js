const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema({
    form: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    msg: {
        type: String,
        maxlenght: 50
    },
    create_as: {
        type: Date,
        required: true
    }
})


const Chat = mongoose.model("Chat", chatSchema);

module.exports = Chat;