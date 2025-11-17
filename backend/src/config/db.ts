import mongoose from "mongoose";
import { ENV } from "../lib/env.js";

export default async function dbConnect(){
    try{
        await mongoose.connect(ENV.DB_URL!);
        console.log("DB Connected");
    }catch(err){
        console.log(err);
    }
}