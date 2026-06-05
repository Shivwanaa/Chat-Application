import {Conversation} from '../models/conversation.js'
import { Message } from "../models/message.js";
export const sendMessage=async(req,res)=>{
    try{
        const senderId=req.id;
        const recieverId=req.params.id;
        const {msg}=req.body;
        console.log('Request Body:', req.body);
        let gotConversation=await Conversation.findOne({
            participants:{$all:[senderId,recieverId]},
        });
        if(!gotConversation){
            gotConversation=await Conversation.create({
                participants:[senderId,recieverId]
            })
        };
        const newMessage=await Message.create({
            senderId,
            recieverId,
            msg
        })
        if(newMessage){
            gotConversation.messages.push(newMessage._id);  
        }
        await gotConversation.save();
        //socket.io
        return res.status(200).json(
            {
                message:"sent"
            }
        )

    }
    catch(error){
        console.log(error);
    }
}
export const getMessage=async(req,res)=>{
    try{
         const senderId=req.id;
         const recieverId=req.params.id;
         const conversation=await Conversation.findOne({participants:{$all:[senderId,recieverId]}}).populate("messages");
         console.log(conversation);
    }
    catch(error){
        console.log(error);
    }
}