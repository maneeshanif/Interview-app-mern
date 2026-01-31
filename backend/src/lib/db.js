import mongoose from "mongoose"

import {ENV} from "./env.js"

export const connectDB = async ()=>{
    try {
        if (!ENV.DB_URL) {
            throw new Error("DB_URL is missing in environment variables")
        }
        const conn = await mongoose.connect(ENV.DB_URL, {
            serverSelectionTimeoutMS: 10000
        })
        console.log("✅ connected to db :", conn.connection.host, conn.connection.name)
    } catch (error) {
        console.log("❌ db connection error : ",error.message)
        process.exit(1)
    }
}
