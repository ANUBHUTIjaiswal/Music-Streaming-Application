import { IoSearchOutline } from 'react-icons/io5';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import BottomNav from '../../components/BottomNav/BottomNav';
import PlayingBar from '../../components/PlayingBar/PlayingBar';
import { setCurrentSong } from '../../store/songsSlice';
import './search.css';

const Search = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const dispatch = useDispatch();

  // Function to handle search input changes
  const handleSearchInput = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.trim()) {
      setIsSearching(true);
      try {
        // Make direct API call to search endpoint
        const response = await axios.get(`http://localhost:3000/songs/search?text=${query}`, {
          withCredentials: true
        });
        
        // Transform the response data
        const formattedResults = response.data.songs.map(song => ({
          id: song._id,
          title: song.title,
          artist: song.artist,
          url: song.audio,
          cover: song.poster || '/default-cover.jpg'
        }));
        
        setSearchResults(formattedResults);
      } catch (error) {
        console.error('Search failed:', error);
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    } else {
      // Clear results if search box is empty
      setSearchResults([]);
    }
  };

  // Function to handle song selection
  const handleSongClick = (song) => {
    dispatch(setCurrentSong(song));
  };

  return (
    <div className="search-container">
      <div className="search-input-container">
        <IoSearchOutline className="search-icon" size={20} />
        <input
          type="text"
          className="search-input"
          placeholder="Find in music"
          aria-label="Search music"
          value={searchQuery}
          onChange={handleSearchInput}
        />
      </div>

      <div className="search-results">
        {/* Show searching indicator */}
        {isSearching && (
          <div className="search-message">Searching...</div>
        )}

        {/* Show no results message */}
        {!isSearching && searchQuery && searchResults.length === 0 && (
          <div className="search-message">No songs found</div>
        )}

        {/* Show search results */}
        {searchResults.map((song) => (
          <div
            key={song.id}
            className="song-item"
            onClick={() => handleSongClick(song)}
          >
            <img src={song.cover} alt={song.title} className="song-cover" />
            <div className="song-info">
              <h3>{song.title}</h3>
              <p>{song.artist}</p>
            </div>
          </div>
        ))}
      </div>

      <PlayingBar />
      <BottomNav />
    </div>
  );
};

export default Search;
