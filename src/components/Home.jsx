import React, { useState, useEffect } from 'react';
import  { useNavigate } from 'react-router-dom';
 

const Home = () => {
  const [particles, setParticles] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const particleArray = [];
    for (let i = 0; i < 40; i++) {
      particleArray.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 20,
        duration: Math.random() * 10 + 15
      });
    }
    setParticles(particleArray);

    
  }, []);

  const Particle = ({ particle }) => (
    <div
      className="absolute w-2 h-2 bg-red-500/30 rounded-full animate-pulse"
      style={{
        left: `${particle.left}%`,
        animationDelay: `${particle.delay}s`,
        animationDuration: `${particle.duration}s`,
        animation: `float ${particle.duration}s linear infinite ${particle.delay}s`
      }}
    />
  );

  const FeatureCard = ({ icon, title, description, color = "red" }) => (
    <div className={`group bg-black/60 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:border-${color}-500/50 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-${color}-500/20 text-center`}>
      <div className={`w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-${color}-500 to-${color}-700 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300`}>
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
      <p className="text-white/80 leading-relaxed">{description}</p>
    </div>
  );

  const StatCard = ({ number, label, suffix = "" }) => (
    <div className="text-center group">
      <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
        {number}{suffix}
      </div>
      <p className="text-white/80 font-medium">{label}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Background */}
      <div 
        className="fixed inset-0 bg-gradient-to-br from-black via-red-900/5 to-black"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      />
      
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {particles.map(particle => (
          <Particle key={particle.id} particle={particle} />
        ))}
      </div>

     

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center text-center px-6 z-10">
        <div className="max-w-6xl animate-fade-in-up">
         
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 bg-gradient-to-r from-white via-red-500 to-white bg-clip-text text-transparent leading-tight">
            Create Epic
            <br />
            <span className="bg-gradient-to-r from-red-500 to-red-700 bg-clip-text text-transparent">
              Memes
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            Transform your ideas into viral sensations! Our powerful meme generator offers hundreds of templates, 
            lightning-fast creation, and endless possibilities for humor.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button onClick={() => navigate('/Memelab')} className="group px-10 py-5 bg-gradient-to-r from-red-500 to-red-700 text-white font-bold rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 text-xl flex items-center justify-center space-x-3">
              <span>🚀</span>
              <span>Start Creating</span>
              
            </button>
            
            <button className="px-10 py-5 border-2 border-white/40 text-white font-bold rounded-full hover:bg-red-500/10 hover:border-red-500 hover:-translate-y-2 transition-all duration-300 backdrop-blur-xl text-xl flex items-center justify-center space-x-3">
              <span>▶️</span>
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <StatCard number="29" suffix="+" label="Meme Templates" />
            <StatCard number="1M" suffix="+" label="Memes Created" />
            <StatCard number="50K" suffix="+" label="Happy Users" />
            <StatCard number="24/7" label="Available" />
          </div>
        </div>
        
       
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-6 bg-black/80 backdrop-blur-xl z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-block bg-red-500/20 border border-red-500/50 rounded-full px-6 py-2 text-red-400 font-semibold mb-6">
              ✨ Why Choose Us
            </span>
            <h2 className="text-5xl md:text-6xl font-black mb-8 bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent">
              Meme Creation
              <br />
              Made Simple
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Everything you need to create, customize, and share amazing memes in seconds
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            <FeatureCard
              icon="⚡"
              title="Lightning Fast"
              description="Generate professional-quality memes in seconds with our optimized engine and instant preview."
            />
            <FeatureCard
              icon="🎨"
              title="Huge Template Library"
              description="Choose from 29+ popular meme templates including classics like Distracted Boyfriend and Drake."
            />
            <FeatureCard
              icon="🔧"
              title="Easy Customization"
              description="Add custom text, adjust styling, and personalize every aspect of your meme creation."
            />
            <FeatureCard
              icon="📱"
              title="Mobile Friendly"
              description="Create memes on any device - desktop, tablet, or mobile with our responsive design."
            />
            <FeatureCard
              icon="💾"
              title="Save & Share"
              description="Save your creations locally and share them instantly across social media platforms."
            />
            <FeatureCard
              icon="🆓"
              title="Completely Free"
              description="No subscriptions, no watermarks, no limits. Create unlimited memes absolutely free."
            />
          </div>

         
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6 z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-r from-red-500/20 to-black/40 backdrop-blur-xl rounded-3xl p-12 border border-red-500/30">
            <h2 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-red-500 bg-clip-text text-transparent">
              Ready to Go Viral?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Join millions of creators making the internet funnier, one meme at a time. 
              Your next viral hit is just a click away!
            </p>
            <button onClick={() => navigate('/Memelab')} className="group px-12 py-6 bg-gradient-to-r from-red-500 to-red-700 text-white font-black rounded-full hover:-translate-y-2 hover:shadow-2xl hover:shadow-red-500/50 transition-all duration-300 text-2xl flex items-center justify-center space-x-4 mx-auto">
              <span>🚀</span>
              <span>Create Your First Meme</span>
             
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black/90 backdrop-blur-xl border-t border-red-500/20 py-12 px-6 z-10">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <span className="text-3xl">⚡</span>
            <span className="text-2xl font-black bg-gradient-to-r from-red-500 to-white bg-clip-text text-transparent">
              Meme Maker
            </span>
          </div>
          <p className="text-white/60 mb-8">
            Making the internet funnier, one meme at a time.
          </p>
          <div className="flex justify-center space-x-8 mb-8">
            {['Privacy', 'Terms', 'Support', 'About'].map((item) => (
              <a key={item} href="#" className="text-white/60 hover:text-red-500 transition-colors duration-300">
                {item}
              </a>
            ))}
          </div>
          <div className="text-white/40 text-sm">
            © 2024 Meme Maker. All rights reserved.
          </div>
        </div>
      </footer>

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

export default Home;