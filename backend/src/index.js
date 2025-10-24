import express from "express";
import notesRoutes from "./routes/notesRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from "dotenv"
import rateLimiter from "./middlewares/rateLimiter.js";
import cors from "cors"

dotenv.config();
    
const app=express();
const PORT= process.env.PORT || 5001

//middlewares

app.use(cors({
    origin: "http://thinkboard-rho.vercel.app"
}))

app.use(express.json());
app.use(rateLimiter)

app.use("/api/notes",notesRoutes)
app.use("/api/users",userRoutes)


connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("Server started at port:",PORT)
    })
});



