import { Conversation } from "../model/conversationModel.js";
import { Message } from "../model/messageModel.js";
import mongoose from "mongoose";
import { getReceiverSocketId, io } from "../socket/socket.js";
export const sendMessage = async (req, res) => {
    try {
        const senderId = req.id;
        const reciverId = req.params.id;
        const { message } = req.body;

        let getConersation = await Conversation.findOne({
            participants: { $all: [senderId, reciverId] },
        });
        if (!getConersation) {
            getConersation = await Conversation.create({
                participants: [senderId, reciverId],
            })
        };
        const newMessage = await Message.create({
            senderId,
            reciverId,
            message
        });
        if (newMessage) {
            getConersation.messages.push(newMessage._id);
        };
        // await getConersation.save();
        
        await Promise.all([getConersation.save() , newMessage.save() ])
        //Socket Io
        const receiverSocketId = getReceiverSocketId(reciverId);
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        return res.status(200).json({
            newMessage
        })

    } catch (error) {
        console.log(error);
    }
}

export const getMessage = async (req, res) => {
    try {
        const reciverId = req.params.id;
        const senderId = req.id;
        const conversation = await Conversation.findOne({
            participants: { $all: [senderId, reciverId] }
        }).populate("messages");

        return res.status(200).json(conversation?.messages)

    } catch (error) {
        console.log(error);
    }
} 