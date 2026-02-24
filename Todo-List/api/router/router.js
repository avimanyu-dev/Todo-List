import express from "express"
import { createTodoController, delTodoController, getTodoController, loginController, registerController, updateTodoController } from "../controller/userController.js";
import jwt from "jsonwebtoken"

const router=express.Router();

//middleware
const authMiddleware=async(req, res, next)=>{
if(!req.headers.authorization){
return res.json({
    success:false,
    code:400,
    message:"Token is required",
    data:"",
    error:true
})
}
const rawToken= req.headers.authorization.split(" ");
const token=rawToken[1]

jwt.verify(token, "jwt_secret",(err, decode)=>{
    if(err){
        res.json({
            success:false,
            code:500,
            message:"Internal server error",
            data:"",
            error:true
        });
    }
    else{
        req.user=decode;
        next();
    }
});
}

router.post("/register",registerController)
router.post("/login",loginController)
router.post("/create-todo",authMiddleware,createTodoController)
router.get("/get-todo",authMiddleware,getTodoController)
router.delete("/del-todo/:id",authMiddleware,delTodoController)
router.put("/update-todo/:id",updateTodoController)
export default router;