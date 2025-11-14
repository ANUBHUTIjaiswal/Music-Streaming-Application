import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Create a singleton audio instance
const audioInstance = new Audio();

// Create async thunk for fetching songs
export const fetchSongs = createAsyncThunk(
  'songs/fetchSongs',
  async () => {
    const response = await axios.get('http://localhost:3000/songs/', {
      withCredentials: true
    });
    return response.data.songs.map(song => ({
      id: song._id,
      title: song.title,
      artist: song.artist,
      url: song.audio,
      cover: song.poster || '/default-cover.jpg'
    }));
  }
);

export const searchSongs = createAsyncThunk(
  'songs/searchSongs',
  async (searchText) => {
    const response = await axios.get(`http://localhost:3000/songs/search?text=${searchText}`, {
      withCredentials: true
    });
    return response.data.songs.map(song => ({
      id: song._id,
      title: song.title,
      artist: song.artist,
      url: song.audio,
      cover: song.poster || '/default-cover.jpg'
    }));
  }
);

const initialState = {
  songsList: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  currentSong: null,
  isPlaying: false,
  currentTime: 0
};

const songsSlice = createSlice({
  name: 'songs',
  initialState,
  reducers: {
    setCurrentSong: (state, action) => {
      // Check if it's the same song being clicked
      const isSameSong = state.currentSong?.url === action.payload?.url;
      state.currentSong = action.payload;
      
      if (action.payload?.url) {
        // If same song is clicked again, reset to beginning
        if (isSameSong) {
          audioInstance.currentTime = 0;
          state.currentTime = 0;
        } else {
          // Set new song source if it's a different song
          audioInstance.src = action.payload.url;
          audioInstance.currentTime = 0;
          state.currentTime = 0;
        }
        audioInstance.play();
        state.isPlaying = true;
      }
    },
    setSongs: (state, action) => {
      state.songsList = action.payload;
    },
    setIsPlaying: (state, action) => {
      state.isPlaying = action.payload;
      if (action.payload) {
        audioInstance.play();
      } else {
        audioInstance.pause();
      }
    },
    setCurrentTime: (state, action) => {
      state.currentTime = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSongs.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchSongs.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.songsList = action.payload;
      })
      .addCase(fetchSongs.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setCurrentSong, setSongs, setIsPlaying, setCurrentTime } = songsSlice.actions;
export const selectSongs = (state) => state.songs.songsList;
export const selectCurrentSong = (state) => state.songs.currentSong;
export const selectIsPlaying = (state) => state.songs.isPlaying;
export const selectSongsStatus = (state) => state.songs.status;
export const selectSongsError = (state) => state.songs.error;
export const getAudioInstance = () => audioInstance;

export default songsSlice.reducer;
