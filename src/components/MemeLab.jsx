import React, { useState, useEffect } from 'react';

const generateImgflipMeme = async (template_id, text0, text1) => {
  const username = "GuruKatti";
  const password = "5123guru";
  const response = await fetch("https://api.imgflip.com/caption_image", {
    method: "POST",
    body: new URLSearchParams({
      template_id,
      username,
      password,
      text0,
      text1,
    }),
  });
  const result = await response.json();
  if (result.success) return result.data.url;
  throw new Error(result.error_message || "Meme generation failed");
};

const AVAILABLE_TEMPLATES = [
  { id: "112126428", name: "Distracted Boyfriend" },
  { id: "181913649", name: "Drake Hotline Bling" },
  { id: "124822590", name: "Left Exit 12 Off Ramp" },
  { id: "438680", name: "Batman and Robin" },
  { id: "61579", name: "One Does Not Simply" },
  { id: "4087833", name: "Skeleton" },
  { id: "97984", name: "Disaster Girl" },
  { id: "222403160", name: "Give Money" },
  { id: "61520", name: "F*** Off" },
  { id: "178591752", name: "Bro In" },
  { id: "135256802", name: "Epic Handshake" },
  { id: "1t171a", name: "Man and Woman" },
  { id: "155067746", name: "Pikachu" },
  { id: "5496396", name: "Leonardo DiCaprio" },
  { id: "27813981", name: "Bald Man" },
  { id: "252600902", name: "Astronaut" },
  { id: "28251713", name: "Red Black Lady" },
  { id: "8072285", name: "Dogs" },
  { id: "110163934", name: "Thinking About Women" },
  { id: "180190441", name: "They're The Same" },
  { id: "61544", name: "Bro After HTML" },
  { id: "196652226", name: "Me When Aunt Arrives" },
  { id: "99683372", name: "World Map" },
  { id: "259237855", name: "Laughing Leo" },
  { id: "101910402", name: "Who Would Win" },
  { id: "101440", name: "Charsi" },
  { id: "109765", name: "Results" },
  { id: "9440985", name: "Me When" },
  { id: "195389", name: "Gladiators" }
];

const MemeLab = () => {
  const [template, setTemplate] = useState(AVAILABLE_TEMPLATES[0].id);
  const [top, setTop] = useState("");
  const [bottom, setBottom] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [particles, setParticles] = useState([]);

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

  const handleGenerate = async () => {
    setLoading(true);
    setError("");
    setSaved(false);
    setImgUrl("");
    try {
      const url = await generateImgflipMeme(template, top, bottom);
      setImgUrl(url);
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  };

  const handleSaveMeme = () => {
    if (imgUrl) {
      const selectedTemplate = AVAILABLE_TEMPLATES.find(t => t.id === template);
      const meme = { 
        url: imgUrl, 
        topText: top, 
        bottomText: bottom,
        template: selectedTemplate?.name || 'Unknown',
        timestamp: new Date().toISOString()
      };
      const savedMemes = JSON.parse(localStorage.getItem("myMemes") || "[]");
      localStorage.setItem("myMemes", JSON.stringify([...savedMemes, meme]));
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const selectedTemplate = AVAILABLE_TEMPLATES.find(t => t.id === template);
  const selectedTemplateUrl = `https://i.imgflip.com/${template}.jpg`;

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

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-black via-red-900/10 to-black animate-pulse" />
      
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {particles.map(particle => (
          <Particle key={particle.id} particle={particle} />
        ))}
      </div>

      
      {/* Main Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent">
            Meme Lab
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Create hilarious memes with our powerful generator. Choose a template, add your text, and let the magic happen!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Controls */}
          <div className="space-y-8">
            {/* Template Selection */}
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-red-500/30 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <span className="text-3xl mr-3">🎭</span>
                Select Template
              </h2>
              <div className="relative">
                <select
                  value={template}
                  onChange={(e) => {
                    setTemplate(e.target.value);
                    setImgUrl("");
                    setError("");
                  }}
                  className="w-full bg-black/80 border-2 border-white/20 rounded-2xl px-6 py-4 text-white text-lg focus:border-red-500 focus:outline-none transition-all duration-300 appearance-none cursor-pointer hover:border-red-500/50"
                >
                  {AVAILABLE_TEMPLATES.map((t) => (
                    <option key={t.id} value={t.id} className="bg-black">
                      {t.name}
                    </option>
                  ))}
                </select>
                <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            

            {/* Text Inputs */}
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-red-500/30 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <span className="text-3xl mr-3">✏️</span>
                Add Your Text
              </h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-white/80 mb-3 text-lg font-medium">Top Text</label>
                  <input
                    type="text"
                    value={top}
                    onChange={(e) => setTop(e.target.value)}
                    placeholder="Enter top text..."
                    className="w-full bg-black/80 border-2 border-white/20 rounded-2xl px-6 py-4 text-white text-lg focus:border-red-500 focus:outline-none transition-all duration-300 placeholder-white/40 hover:border-red-500/50"
                  />
                </div>
                <div>
                  <label className="block text-white/80 mb-3 text-lg font-medium">Bottom Text</label>
                  <input
                    type="text"
                    value={bottom}
                    onChange={(e) => setBottom(e.target.value)}
                    placeholder="Enter bottom text..."
                    className="w-full bg-black/80 border-2 border-white/20 rounded-2xl px-6 py-4 text-white text-lg focus:border-red-500 focus:outline-none transition-all duration-300 placeholder-white/40 hover:border-red-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={loading || !top || !bottom}
              className="w-full bg-gradient-to-r from-red-500 to-red-700 hover:from-red-600 hover:to-red-800 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed text-white font-bold py-6 px-8 rounded-2xl text-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-500/40 flex items-center justify-center space-x-3"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <span>🚀</span>
                  <span>Generate Meme</span>
                </>
              )}
            </button>

            {/* Error Message */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/50 rounded-2xl p-4 text-red-400 text-center">
                <span className="text-2xl mr-2">⚠️</span>
                {error}
              </div>
            )}
          </div>

          {/* Right Column - Generated Meme */}
          <div className="sticky top-8">
            <div className="bg-black/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-red-500/30 transition-all duration-300">
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <span className="text-3xl mr-3">✨</span>
                Your Meme
              </h2>
              
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 min-h-96 flex flex-col items-center justify-center border-2 border-dashed border-white/20 hover:border-red-500/40 transition-all duration-300">
                {loading ? (
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-red-500 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-white/80 text-lg">Creating your meme...</p>
                    <p className="text-white/60 text-sm mt-2">This may take a few seconds</p>
                  </div>
                ) : imgUrl ? (
                  <div className="w-full">
                    <img 
                      src={imgUrl} 
                      alt="Generated Meme" 
                      className="w-full max-w-lg mx-auto rounded-xl shadow-2xl"
                    />
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="text-6xl mb-4">🎨</div>
                    <p className="text-white/60 text-lg mb-2">Your meme will appear here</p>
                    <p className="text-white/40 text-sm">Add text and click generate!</p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              {imgUrl && !loading && (
                <div className="flex gap-4 mt-6">
                  <button 
                    onClick={handleSaveMeme}
                    className="flex-1 bg-black/80 border-2 border-white/20 hover:border-green-500 hover:bg-green-500/10 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5v14l7-7 7 7V5z" />
                    </svg>
                    <span>Save</span>
                  </button>
                  <button 
                    onClick={() => window.open(imgUrl, '_blank')}
                    className="flex-1 bg-black/80 border-2 border-white/20 hover:border-blue-500 hover:bg-blue-500/10 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:-translate-y-1 flex items-center justify-center space-x-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                    <span>Open</span>
                  </button>
                </div>
              )}

              {/* Save Success Message */}
              {saved && (
                <div className="mt-4 bg-green-500/10 border border-green-500/50 rounded-2xl p-4 text-green-400 text-center animate-pulse">
                  <span className="text-2xl mr-2">✅</span>
                  Meme saved successfully!
                </div>
              )}
            </div>
          </div>
        </div>

        
      </div>

      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default MemeLab;