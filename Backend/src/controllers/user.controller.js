import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();


export async function register(req, res) {

    const { username, password } = req.body;
    
    const existingUser = await userModel.findOne({
        username
    });

    if(existingUser) {
        return res.status(400).json({
            message: "Username already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        password: hashedPassword
    })

    const token = jwt.sign({ userId: user._id}, process.env.JWT_SECRET, { expiresIn: "3d"});
    // Note: In a real application, you should store the secret key in an environment variable.

    res.cookie("token", token);

    res.status(201).json({
        message: "User registered successfully",
        user:{
            id:user._id,
            username:user.username
        },
        token
    })
}


export async function login(req,res) {

    const {username,password} = req.body;

    const user = await userModel.findOne({username});

    if(!user){
        return res.status(400).json({
            message: "Invalid username or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign({userId:user._id}, process.env.JWT_SECRET, { expiresIn: "3d" });

    res.cookie("token", token);

    res.status(200).json({
        message:"Login successful",
        user:{
            id: user._id,
            username:user.username
        },
        token
    })
}
