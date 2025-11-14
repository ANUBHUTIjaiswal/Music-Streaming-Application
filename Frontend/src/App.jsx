import React from 'react';
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import Register from './pages/Register/register.jsx';
import Login from './pages/Login/login.jsx';
import Home from './pages/Home/home.jsx';
import Search from './pages/Search/search.jsx';
import Upload from './pages/Upload/upload.jsx';

const App = () => {
  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/search' element={<Search />} />
          <Route path='/upload' element={<Upload />} />
        </Routes>
      </Router>
    </>
  )
}

export default App
