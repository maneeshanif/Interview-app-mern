// const express = require("express") this old module and defualt common js 
import express from "express"
import dotenv from "dotenv"
import {ENV} from "./lib/env.js"

dotenv.config()

const app = express()

app.get("/health",(req,res)=>{
    res.status(200).json({msg:"success from backend "})
})

app.listen(ENV.PORT,()=>{
    console.log("server is running on port : ",ENV.PORT)
})