import { User } from "../models/userModel.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
export const register=async(req,res)=>{
    try{
        const {fullName,username,password,gender}=req.body;
        if(!fullName||!username||!password||!gender){
            return res.status(400).json({message:"all fields are required"});
        }
        const user=await User.findOne({username});
        if(user){
            return res.status(400).json({message:"username aldready used"});
        }
        const hashedpassword=await bcrypt.hash(password,10);
        const mp=`https://avatar.iran.liara.run/public/boy?username=${username}`;
        const fp=`https://avatar.iran.liara.run/public/girl?username=${username}`;
        
        await User.create({
            fullName,
            username,
            password:hashedpassword,
            profilephoto:gender==="male"?mp:fp,
            gender
        });
        return res.status(201).json({
            message:"Account created succesfully"
        })
    }
    catch(error){
        console.log(error);
    }

}
export const login=async(req,res)=>{
    try{
        const{username,password}=req.body;
        if(!username||!password){
            return res.status(400).json({message:"all fields required"});
        }
        const user=await User.findOne({username});
        if(!user){
            return res.status(400).json({message:"User does not exist with this username"});
        }
        const match=await bcrypt.compare(password,user.password);
        if(!match){
            return res.status(400).json({message:"Password is wrong"});
        }
        const tokendata={
            id:user._id,
        };
        const token=await jwt.sign(tokendata,process.env.SECRET_KEY,{expiresIn:'1d'});
        return res.status(201).cookie("token",token,{maxAge:1*24*60*60*1000,httpOnly:true,sameSite:'strict'}).json({
            _id:user._id,
            username:user.username,
            fullName:user.fullName,
        });
    }
    catch(error){
        console.log(error);
    }
}
export const logout=(req,res)=>{
    try{
        return res.status(200).cookie("token"," ",{maxAge:0}).json({
            message:"Logged out"
        });
    }
    catch(error){
        console.log(error);
    }
}
export const findOtherUsers=async(req,res)=>{
    try{
        const loggedUserId=req.id;
        const otherUsers=await User.find({_id:{$ne:loggedUserId}}).select("-password");
        return res.status(200).json(otherUsers); 
    }
    catch(error){
        console.log(error);
    }
}