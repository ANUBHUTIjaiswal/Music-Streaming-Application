import express from 'express';
import { upload, getSong, getSongById, searchSongs } from '../controllers/song.controller.js';
import multer from 'multer';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';

dotenv.config();

const router = express.Router();

const storage = multer.memoryStorage();
const uploadMiddleware = multer({ storage: storage });

router.use((req, res, next) => {

    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized user"
        })
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // req.user = decoded; // Attach user info to request object
        next();
    } catch (err) {
        return res.status(401).json({
            message: "Invalid token"
        })

    }
})

router.post('/upload', uploadMiddleware.single("song"), upload)
router.get('/', getSong);
router.get('/search', searchSongs);
router.get('/:id', getSongById);

export default router;