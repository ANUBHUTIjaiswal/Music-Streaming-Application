import ImageKit from 'imagekit';
import dotenv from 'dotenv';

dotenv.config();

var imagekit = new ImageKit({
    publicKey : process.env.public_key,
    privateKey : process.env.private_key,
    urlEndpoint : process.env.Url_endpoint
});

export function uploadFile(file){
    return new Promise((resolve, reject)=>{
         imagekit.upload({
            file: file,
            fileName: "audio-file-" + Date.now() + ".mp3",
            folder: "/audio-files/"
         },function(error, result){
            if(error) {
                reject(error);
            } else {
                resolve(result);
            }
         });
    });
}