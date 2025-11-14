import mongoose from "mongoose";


const songSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        unique:true,
    },
    artist:{
        type:String,
        required:true,
    },
    poster:{
        type:String,
        default:"https://www.afrocharts.com/images/song_cover-500x500.png"
    },
    audio:{
        type:String,
        required:true,
    }
})

const songModel = mongoose.model("Song", songSchema);

export default songModel;