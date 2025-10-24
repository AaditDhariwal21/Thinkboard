import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export async function registerUser(req,res) {
    try {
        const {name,email,password}=req.body

        if(!name || !email || !password) return res.status(400).json({message:"Fill all fields"})
        
        const userExists=await User.findOne({email: email.toLowerCase()});
        if(userExists) return res.status(400).json({message:"A user is already registered with this email."})

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser= await User.create({
            name:name,
            email:email,
            password:hashedPassword
        })

        if (newUser) {
            const token = jwt.sign(
                { id: newUser._id, email: newUser.email },
                process.env.JWT_SECRET,
                { expiresIn: process.env.JWT_EXPIRES_IN || "30d" }
            );

            res.status(201).json({
                message: "Registration successful",
                token,
                user: {
                    _id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    createdAt: newUser.createdAt,
                },
            });
        } else {
            res.status(400);
            throw new Error('Invalid user data');
        }
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}

export async function loginUser(req,res) {
    try {
        const {email,password}=req.body

        if(!email || !password) return res.status(400).json({message:"Please fill all fields"})

        const user=await User.findOne({email: email.toLowerCase()})
        if(!user) return res.status(404).json({message:"No user found with this email. Please register"})

        const matching=await bcrypt.compare(password,user.password);
        if(!matching) return res.status(401).json({message:"Invalid credentials"})

        const token = jwt.sign(
            { id: user._id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "30d" }
        );

        res.status(200).json({
             message: "Login successful",
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
            },
        });
    } catch (error) {
        res.status(500).json({message:"Internal Server Error"})
    }
}
