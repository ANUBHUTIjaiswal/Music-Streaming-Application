import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { IoPlaySharp, IoPauseSharp } from 'react-icons/io5';
import { selectCurrentSong, selectIsPlaying, setIsPlaying, setCurrentTime, getAudioInstance } from '../../store/songsSlice';
import './PlayingBar.css';

const PlayingBar = () => {
  const dispatch = useDispatch();
  const currentSong = useSelector(selectCurrentSong);
  const isPlaying = useSelector(selectIsPlaying);
  const audioInstance = getAudioInstance();

  useEffect(() => {
    // Handle song completion
    const handleSongEnd = () => {
      dispatch(setIsPlaying(false));
    };

    // Handle time update
    const handleTimeUpdate = () => {
      dispatch(setCurrentTime(audioInstance.currentTime));
    };

    // Add event listeners
    audioInstance.addEventListener('ended', handleSongEnd);
    audioInstance.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      // Clean up event listeners
      audioInstance.removeEventListener('ended', handleSongEnd);
      audioInstance.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [dispatch]);

  const togglePlayPause = () => {
    if (currentSong?.url) {
      dispatch(setIsPlaying(!isPlaying));
    }
  };

  return (
    <div className="playing-bar">
      <div className="song-info1">
        <img
          src={currentSong?.cover || 'https://images.unsplash.com/photo-1618609377864-68609b857e90?auto=format&fit=crop&w=48&h=48'}
          alt={currentSong?.title || 'No song playing'}
          className="song-image"
        />
        <div className="song-details">
          <h3 className="song-title">{currentSong?.title || 'No song selected'}</h3>
          <p className="song-artist">{currentSong?.artist || 'Unknown artist'}</p>
        </div>
      </div>
      <div className="player-controls">
        <button 
          className="play-button" 
          aria-label={isPlaying ? "Pause" : "Play"}
          onClick={togglePlayPause}
        >
          {isPlaying ? <IoPauseSharp size={20} /> : <IoPlaySharp size={20} />}
        </button>
      </div>
    </div>
  );
};

export default PlayingBar;
