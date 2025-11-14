import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  IoHomeOutline, 
  IoSearchOutline, 
  IoBookmarkOutline, 
  IoPersonOutline 
} from 'react-icons/io5';
import './BottomNav.css';

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      <div 
        className={`nav-item ${location.pathname === '/' ? 'active' : ''}`} 
        onClick={() => navigate('/')}
      >
        <IoHomeOutline size={24} />
      </div>
      <div 
        className={`nav-item ${location.pathname === '/search' ? 'active' : ''}`} 
        onClick={() => navigate('/search')}
      >
        <IoSearchOutline size={24} />
      </div>
      <div 
        className={`nav-item ${location.pathname === '/upload' ? 'active' : ''}`} 
        onClick={() => navigate('/upload')}
      >
        <IoBookmarkOutline size={24} />
      </div>
      <div 
        className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`} 
        onClick={() => navigate('/profile')}
      >
        <IoPersonOutline size={24} />
      </div>
    </nav>
  );
};

export default BottomNav;
