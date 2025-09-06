import React, { useState, useEffect } from "react";

const MyMemes = () => {
  const [memes, setMemes] = useState([]);
  const [particles, setParticles] = useState([]);


  useEffect(() => {
    const saved = localStorage.getItem("myMemes");
    if (saved) setMemes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    // Create floating particles
    const particleArray = [];
    for (let i = 0; i < 30; i++) {
      particleArray.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: Math.random() * 8 + 12
      });
    }
    setParticles(particleArray);
  }, []);

  const Particle = ({ particle }) => (
    <div
      className="absolute w-2 h-2 bg-red-500/20 rounded-full animate-pulse"
      style={{
        left: `${particle.left}%`,
        animationDelay: `${particle.delay}s`,
        animationDuration: `${particle.duration}s`,
        animation: `float ${particle.duration}s linear infinite ${particle.delay}s`
      }}
    />
  );

  const handleDelete = (index) => {
    const updatedMemes = memes.filter((_,i) => i !== index);
    setMemes(updatedMemes);
    localStorage.setItem("myMemes", JSON.stringify(updatedMemes));
  };

  return (
    <div className="bg-black w-full min-h-screen p-8">
       <div className="fixed inset-0 bg-gradient-to-br from-black via-red-900/10 to-black animate-pulse" />
       <div className="fixed inset-0 pointer-events-none">
        {particles.map(particle => (
          <Particle key={particle.id} particle={particle} />
        ))}
      </div>
      <h1 className="text-4xl font-bold mb-6 text-white">My Meme Collection</h1>
      <p className="text-lg text-white mb-8">
        Here you can view all the memes you have saved.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {memes.length === 0 ? (
          <div className="text-white col-span-full text-center">
            No memes saved yet!
          </div>
        ) : (
          memes.map((meme, idx) => (
            <div
              key={idx}
              className="bg-red-800 rounded shadow p-4 flex flex-col items-center relative text-white"
            >
              <img
                src={meme.url}
                alt={`Meme ${idx + 1}`}
                className="rounded mb-4 max-h-64"
              />
              <p className="text-center font-semibold">
                {meme.topText}
                <br />
                {meme.bottomText}
              </p>
              <button
                onClick={() => handleDelete(idx)}
                className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded hover:bg-red-700 transition text-xs"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyMemes;
