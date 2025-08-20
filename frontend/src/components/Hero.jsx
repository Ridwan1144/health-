import React from "react";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/50 to-black">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255, 107, 53, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 75% 75%, rgba(255, 107, 53, 0.05) 0%, transparent 50%)`
        }} />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
              <span className="text-white">Flexible AI workflow automation</span>
              <br />
              <span className="text-orange-500">for technical teams</span>
            </h1>
            
            <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
              Build with the precision of code or the speed of drag-n-drop. Host 
              with on-prem control or in-the-cloud convenience. n8n gives you 
              more freedom to implement multi-step AI agents and integrate apps 
              than any other tool.
            </p>
          </div>
          
          <div className="flex space-x-4">
            <Button 
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold"
              onClick={() => navigate("/editor")}
            >
              Get started for free
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-gray-700 text-white hover:bg-gray-800 px-8 py-4 text-lg font-semibold"
            >
              Talk to sales
            </Button>
          </div>
        </div>
        
        {/* Lightning Bolt Graphic */}
        <div className="hidden lg:flex justify-center items-center">
          <div className="relative">
            {/* Main Lightning Shape */}
            <div className="w-80 h-80 relative">
              <svg
                viewBox="0 0 320 320"
                className="w-full h-full"
                fill="none"
              >
                <defs>
                  <linearGradient id="lightning-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{stopColor: '#FF6B35', stopOpacity: 1}} />
                    <stop offset="50%" style={{stopColor: '#FF8C42', stopOpacity: 1}} />
                    <stop offset="100%" style={{stopColor: '#FF4500', stopOpacity: 1}} />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge> 
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                <path
                  d="M160 20 L120 160 L180 160 L140 300 L240 140 L180 140 L220 20 Z"
                  fill="url(#lightning-gradient)"
                  filter="url(#glow)"
                />
              </svg>
            </div>
            
            {/* Glowing Particles */}
            <div className="absolute inset-0 animate-pulse">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-orange-400 rounded-full opacity-60"
                  style={{
                    left: `${20 + Math.random() * 60}%`,
                    top: `${20 + Math.random() * 60}%`,
                    animationDelay: `${i * 0.5}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;