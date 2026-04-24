import { User } from "../model/userModel.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import cookie from "cookie-parser"

export const register = async (req, res) => {
    try {
        const { fullName, username, password, confirmPassword, gender } = req.body;
        if (!fullName || !username || !password || !confirmPassword || !gender) {
            return res.status(400).json({ message: "All fields are required" });
        }
        if (password !== confirmPassword) {
            return res.status(400).json({ message: "Password and confirm password do not match" });
        }
        const user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ message: "Username already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        //profile photo
        const time = new Date().getTime();
        const maleProfilePhotos = `https://xsgames.co/randomusers/avatar.php?g=male&t=${time}`;
        const femaleProfilePhotos = `https://xsgames.co/randomusers/avatar.php?g=female&t=${time}`;

        await User.create({
            fullName,
            username,
            password: hashedPassword,
            profilePhoto: gender === "male" ? maleProfilePhotos : femaleProfilePhotos,
            gender
        })
        return res.status(201).json({
            message: "User registered successfully",
            success: true
        });
    } catch (error) {
        res.status(500).json({ message: "Error registering user" });
    }
}


export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(400).json({
                message: "Invalid username or password",
                success: false
            });
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Invalid username or password",
                success: false
            });
        }

        const tokenData = {
            userId: user._id
        }

        const token = await jwt.sign(tokenData, process.env.JWT_SECRET_KEY, { expiresIn: "7d" });
        return res.status(200).cookie("token", token, {
            maxAge: 5 * 24 * 60 * 60 * 1000,
            httpOnly:true,
            sameSite:"strict"
        }).json({
            _id:user._id,
            username:user.username,
            fullName:user.fullName,
            profilePhoto:user.profilePhoto
        });

    } catch (error) {
        res.status(500).json({ message: "Error logging in user" });
    }
}

export const logout = (req, res) =>{
    try {
        return res.status(200).cookie("token","",{
            maxAge:0
        }).json({
            message:"User Logout successfully",
        })
    } catch (error) {
        console.log(error);
    }
}

export const getOtherUsers = async (req, res) =>{
    try {
        const loggedInUserId = req.id;
        const otherUsers = await User.find({_id:{$ne:loggedInUserId}}).select("-password");
        return res.status(200).json({otherUsers})
    } catch (error) {
        console.log(error);
    }
}