import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import userRoute from "./routes/userRoute.js";
import messageRoute from "./routes/messageRoute.js"
import cookie from "cookie-parser"
import cors from "cors"
import { app,server } from "./socket/socket.js";

import dns from 'dns';
import cookieParser from 'cookie-parser';
dns.setServers(["8.8.8.8", "1.1.1.1"])

dotenv.config({});

// const app = express();

const PORT = process.env.PORT || 8080;

//middleware
app.use(express.urlencoded({ extended: true }))
app.use(express.json());
app.use(cookieParser());
const corsOption = {
    origin:"http://localhost:5173",
    credentials :true,
};

app.use(cors(corsOption));

//Routes
app.use("/api/v1/user", userRoute)
app.use("/api/v1/message", messageRoute)

server.listen(PORT, () => {
    connectDB()
    console.log(`Server is running on PORT : ${PORT}`);
})