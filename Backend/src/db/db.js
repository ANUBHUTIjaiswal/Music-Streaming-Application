import mongoose from "mongoose";


function connectDB(){
    mongoose.connect("mongodb://localhost:27017/musicStreamingPro")
    .then(()=>{
        console.log("Connected to MongoDB");
    })
    .catch((err)=>{
        console.log("Error connecting to MongoDB:",err);
    })
}


export default connectDB;