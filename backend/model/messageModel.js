import mongoose from "mongoose";

const messageModel = new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        reuired:true
    },
    reciverId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        reuired:true
    },
    message:{
        type:String,
        required:true
    }
}, {timestamps:true});

export const Message = mongoose.model("Message",messageModel);