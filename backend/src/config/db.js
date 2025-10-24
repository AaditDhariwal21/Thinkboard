import mongoose from "mongoose"

export const connectDB= async ()=>{
    try {
       await mongoose.connect(process.env.MONGO_URI) 
       console.log("MonogDB connected successfully")
    } catch (error) {
        console.error("Erorr connecting to MongoDB",error)   
    }
}