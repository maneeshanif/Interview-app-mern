// const express = require("express") this old module and defualt common js 
import express from "express"
import dotenv from "dotenv"
import {ENV} from "./lib/env.js"
import { connectDB } from "./lib/db.js"
import cors from "cors"
import {serve} from "inngest/express"
import {inngest,functions} from "./lib/inngest.js"

dotenv.config()

const app = express()


// Middlewares
app.use(express.json())
app.use(cors({origin:ENV.CLIENT_URL,credentials:true}))


app.use("/api/inngest",serve({client:inngest,functions}))


app.get("/health",(req,res)=>{
    res.status(200).json({msg:"success from backend "})
})




const startServer = async ()=>{
    try {
        await connectDB()
        app.listen(ENV.PORT,()=>{
            console.log("server is running on port : ",ENV.PORT)
        })
    } catch (error) {
        console.log("❌ server connection error : ",error.message)
        process.exit(1)
    }
}

startServer()