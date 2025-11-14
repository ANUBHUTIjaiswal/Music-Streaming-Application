import mongoose from "mongoose";


const schema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    }
})


const userModel = mongoose.model("User", schema);

export default userModel;