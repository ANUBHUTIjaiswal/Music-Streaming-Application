import './home.css';
import { useSelector, useDispatch } from 'react-redux';
import BottomNav from '../../components/BottomNav/BottomNav.jsx';
import PlayingBar from '../../components/PlayingBar/PlayingBar.jsx';
import { BiSearch } from 'react-icons/bi';
import { IoMusicalNotesOutline } from "react-icons/io5";
import { setCurrentSong, fetchSongs, selectSongsStatus, selectSongsError } from '../../store/songsSlice.js';
import { useEffect } from 'react';

const Home = () => {
  const songs = useSelector((state) => state.songs.songsList);
  const currentSong = useSelector((state) => state.songs.currentSong);
  const status = useSelector(selectSongsStatus);
  const error = useSelector(selectSongsError);
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSongs());
    }
  }, [status, dispatch])

  return (
    <div className="home-container">
      <header className="header">
        <span className="header-icon">
          <IoMusicalNotesOutline size={22} />
        </span>
        <span className="header-title">Stream</span>
        <button className="search-button">
          <BiSearch size={22} />
        </button>
      </header>

      <main className="song-list">
        {status === 'loading' && <div>Loading songs...</div>}
        {status === 'failed' && <div>Error: {error}</div>}
        {status === 'succeeded' && songs.map(song => (
          <div 
            key={song._id || song.id} 
            className="song-item"
            onClick={() => dispatch(setCurrentSong(song))}
            style={{ cursor: 'pointer' }}
          >
            <img src={song.cover || '/default-cover.jpg'} alt={song.title} className="song-cover" />
            <div className="song-info">
              <span className="song-title">{song.title}</span>
              <span className="song-artist">{song.artist}</span>
            </div>
          </div>
        ))}
      </main>

      <div className="now-playing">
        <img 
          src={currentSong?.cover || '/default-cover.jpg'} 
          alt={currentSong?.title || 'No song playing'} 
          className="current-cover" 
        />
        <div className="current-info">
          <span className="current-title">{currentSong?.title || 'No song selected'}</span>
          <span className="current-artist">{currentSong?.artist || 'Unknown artist'}</span>
        </div>
        <button 
          className="play-button"
          onClick={() => {
            // Find the PlayingBar's toggle button and click it
            const playingBarButton = document.querySelector('.playing-bar .play-button');
            if (playingBarButton) {
              playingBarButton.click();
            }
          }}
        >
          <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="black"/><polygon points="10,8 17,12 10,16" fill="#fff"/></svg>
        </button>
      </div>
        <PlayingBar />
        <BottomNav />
    </div>
  );
};

export default Home;
