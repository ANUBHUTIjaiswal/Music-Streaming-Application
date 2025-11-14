import React, { useState } from 'react';
import './upload.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { fetchSongs } from '../../store/songsSlice';

const Upload = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        title: '',
        artist: '',
        audioFile: null,
        imageFile: null
    });
    const [isLoading, setIsLoading] = useState(false);

    const handleBack = () => {
        navigate(-1);
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleFileChange = (e, type) => {
        setFormData({
            ...formData,
            [type]: e.target.files[0]
        });
    };

    const handleSubmit = async () => {
        try {
            setIsLoading(true);
            const formDataToSend = new FormData();
            formDataToSend.append('title', formData.title);
            formDataToSend.append('artist', formData.artist);
            if (formData.audioFile) {
                formDataToSend.append('song', formData.audioFile); // Changed to 'song' to match backend
            }

            const response = await axios.post(
                'http://localhost:3000/songs/upload',
                formDataToSend,
                {
                    withCredentials: true,
                }
            );

            // Refresh the songs list in Redux store
            await dispatch(fetchSongs());
            
            alert('Song uploaded successfully!');
            navigate('/');
        } catch (error) {
            alert('Error uploading song: ' + (error.response?.data?.message || error.message));
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="upload-container">
            <header className="upload-header">
                <button onClick={handleBack} className="back-button">←</button>
                <h1>Upload Music</h1>
            </header>

            <main className="upload-form">
                <div className="form-group">
                    <input 
                        type="text"
                        name="title"
                        placeholder="Song Title"
                        className="form-input"
                        value={formData.title}
                        onChange={handleInputChange}
                    />
                </div>

                <div className="form-group">
                    <input 
                        type="text"
                        name="artist"
                        placeholder="Artist Name"
                        className="form-input"
                        value={formData.artist}
                        onChange={handleInputChange}
                    />
                </div>

                <div className="upload-buttons">
                    <div className="file-upload-group">
                        <input
                            type="file"
                            id="audioFile"
                            accept="audio/*"
                            onChange={(e) => handleFileChange(e, 'audioFile')}
                            style={{ display: 'none' }}
                        />
                        <button 
                            className="upload-file-btn"
                            onClick={() => document.getElementById('audioFile').click()}
                        >
                            {formData.audioFile ? 'Audio File Selected' : 'Upload Audio File'}
                        </button>
                    </div>
                    
                    <div className="file-upload-group">
                        <input
                            type="file"
                            id="imageFile"
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, 'imageFile')}
                            style={{ display: 'none' }}
                        />
                        <button 
                            className="upload-file-btn"
                            onClick={() => document.getElementById('imageFile').click()}
                        >
                            {formData.imageFile ? 'Image File Selected' : 'Upload Image File'}
                        </button>
                    </div>
                </div>
            </main>

            <button 
                className="submit-button"
                onClick={handleSubmit}
                disabled={isLoading || !formData.title || !formData.artist || !formData.audioFile}
            >
                {isLoading ? 'Uploading...' : 'Upload Music'}
            </button>
        </div>
    );
};

export default Upload;
