import express from 'express'
import './config/env.js';
import cookieParser from 'cookie-parser';
import cors from "cors"

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js"
import adminRoutes from "./routes/adminRoutes.js"

import authenticate from './middlewares/authMiddleware.js';
import isAdmin from './middlewares/isAdminMiddleware.js';


const app = express();
const port = 3000;

app.use(
    cors({
        origin: process.env.FRONTEND_URI,
        credentials: true, //used with cookes.
    })
);
app.use(cookieParser());
app.use(express.json())

app.use("/auth", authRoutes);
app.use("/users", authenticate, userRoutes);
app.use("/admin", authenticate, isAdmin, adminRoutes);

app.listen(port, () => {
    console.log(`Server running at port ${port}`);
});


