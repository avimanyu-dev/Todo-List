import { UserModel, TodoModel } from "../model/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

//register controller
export const registerController = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const isExist = await UserModel.findOne({ email });
        if (isExist) {
            return res.json({
                success: false,
                code: 400,
                message: "User already Exist",
                data: isExist,
                error: true
            });
        } else {
            const hashPassword = await bcrypt.hash(password, 10)
            const data = new UserModel({ name, email, password: hashPassword });
            const result = await data.save();
            return res.json({
                success: true,
                code: 200,
                message: "User register successfully",
                data: result,
                error: false
            })
        }
    } catch (err) {
        return res.json({
            success: false,
            code: 500,
            message: "Internal server error",
            data: {},
            error: true
        })
    }
}

//login controller
export const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.json({
                success: false,
                code: 404,
                message: "User not found",
                error: true
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({
                success: false,
                code: 400,
                message: "Invalid email or password",
                error: true
            });
        }

        const token = jwt.sign({ id: user._id, email: user.email }, "jwt_secret", { expiresIn: "1h" });

        return res.json({
            success: true,
            code: 200,
            message: "Login success",
            token,
            error: false
        });

    } catch (err) {
        return res.json({
            success: false,
            code: 500,
            message: "Internal server error",
            error: true
        });
    }
}

//create-todo
export const createTodoController = async (req, res) => {
    try {
        const { name, status } = req.body;
        const isExist = await TodoModel.findOne({ name });
        if (isExist) {
            return res.json({
                success: false,
                code: 404,
                message: "Name already exist",
                data: isExist,
                error: true
            })
        } else {
            const data = new TodoModel({ name, status });
            const result = await data.save();
            return res.json({
                success: true,
                code: 200,
                message: "Todo created",
                data: result,
                error: false
            })
        }
    } catch (err) {
        return res.json({
            success: false,
            code: 500,
            message: "Internal server Error",
            data: "",
            error: true
        })
    }
}

//get-todo
export const getTodoController = async (req, res) => {
    try {
        const data = await TodoModel.find()
        res.json({
            success: true,
            code: 201,
            message: "Todo found",
            data: data,
            error: false
        })
    } catch (err) {
        res.json({
            success: false,
            code: 404,
            message: "Internal server error",
            data: "",
            error: true
        });
    }
}

//delete-todo
export const delTodoController = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await TodoModel.deleteOne({ _id: id })
        res.json({
            success: true,
            code: 201,
            message: "Delete Successfully",
            data: result,
            error: false
        })
    } catch (err) {
        res.json({
            success: false,
            code: 500,
            message: "Internal server error",
            data: "",
            error: true
        })
    }
}

//update-todo
export const updateTodoController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.params);

        // const { name, status } = req.body;
        // const result = await TodoModel.updateOne({ _id: id }, { $set: { name, status } })
        res.json({
            success: true,
            code: 201,
            message: "Updated Successfully",
            // data: result,
            error: false
        })
    } catch (err) {
        res.json({
            success: false,
            code: 500,
            message: err.message,
            data: "",
            error: true
        })
    }
}