import mongoose from "mongoose"

export const dbConnect=async ()=>{
    const conn=await mongoose.connect("mongodb://localhost:27017/Api")
    if(conn){
        console.log("Database connected");    
    }
}