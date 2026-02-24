import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String
})
export const UserModel=mongoose.model("users",userSchema);

const todoSchema=new mongoose.Schema({
    name:String,
    status:String
})
export const TodoModel=mongoose.model("todos",todoSchema)