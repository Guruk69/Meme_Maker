// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import MemeLab from './components/MemeLab';
import MyMemes from './components/Mymemes';
import Explore from './components/Explore';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Memelab" element={<MemeLab />} />
        <Route path="/Mymemes" element={<MyMemes />} />
        <Route path="/Explore" element={<Explore />} />
       
      </Routes>
    </Router>
  );
}

export default App;
