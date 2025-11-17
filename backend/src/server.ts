import express from "express";
import { ENV } from "./lib/env.js";
import dbConnect from "./config/db.js"

dbConnect();
const app = express();

app.listen((ENV.PORT || 3000), ()=>{
    console.log(`Server running on ${ENV.PORT}`);
});

