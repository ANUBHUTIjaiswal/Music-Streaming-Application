import { uploadFile } from "../services/storage.service.js";
import songModel from "../models/song.model.js"


export async function upload(req,res) {

    // console.log("File received:", req.file);
    
    const result = await uploadFile(req.file.buffer);
    const {title, artist} = req.body;
    const url = result.url;
    
    const song = await songModel.create({
        title,
        artist,
        audio:url
    })

    res.status(201).json({
        message: "Song uploaded successfully",
        song:{
            id: song._id,
            title: song.title,
            artist: song.artist,
            audio: song.audio
        }
    })
}

export async function getSong(req, res) {

    const songs = await songModel.find();

    res.status(200).json({
        songs
    })
}

export async function getSongById(req,res){
    const id = req.params.id;

    const song = await songModel.findOne({
        _id: id
    })

    res.status(200).json({
        message: "Song fetched successfully",
        song
    })
}

export async function searchSongs(req,res){
    const query = req.query.text;

    const song = await songModel.find({
        title:{
            $regex: query,
            $options: "i" // case-insensitive search
        }
    })

    res.status(200).json({
        message: "Songs fetched successfully",
        songs: song
    })
}