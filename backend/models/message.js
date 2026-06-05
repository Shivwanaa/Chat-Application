import mongoose from 'mongoose';
const message=new mongoose.Schema({
    senderId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    recieverId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    msg:{
        type:String,
        required:true
    }

},{timestamps:true});
export const Message=mongoose.model("Message",message);