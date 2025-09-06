import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
  const navItems = [
    { name: 'Home', to: '/' },
    { name: 'Meme Lab', to: '/Memelab' },
    { name: 'My Memes', to: '/Mymemes' },
    { name: 'Explore', to: '/Explore' },
  ];

  return (
    <nav className="relative z-50 bg-black/90 backdrop-blur-xl border-b border-red-500/30 px-6 py-5">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">⚡</span>
          <span className="text-3xl font-black bg-gradient-to-r from-red-500 to-white bg-clip-text text-transparent">
            Meme Maker
          </span>
        </div>
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `font-semibold transition-all duration-300 hover:-translate-y-1 relative group ${
                  isActive ? 'text-red-500' : 'text-white/90 hover:text-red-500'
                }`
              }
            >
              {item.name}
              
              
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
