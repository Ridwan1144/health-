import React, { useState } from "react";
import { Button } from "./ui/button";
import { 
  Camera, 
  Headphones,
  Eye,
  Globe,
  Gamepad2,
  Menu,
  X
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { icon: Camera, label: "360°", path: "/360" },
    { icon: Headphones, label: "Relax", path: "/relax" },
    { icon: Eye, label: "POV", path: "/pov" },
    { icon: Globe, label: "Globe", path: "/globe" },
    { icon: Camera, label: "OG", path: "/og" },
    { icon: Gamepad2, label: "Game", path: "/game" }
  ];

  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left - Merch */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-gray-800">&</span>
          </div>
          <span className="text-white font-semibold">Merch</span>
        </div>

        {/* Center - Navigation Icons */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => navigate(item.path)}
              className="flex flex-col items-center space-y-1 text-white hover:text-gray-300 transition-colors group"
            >
              <div className="w-10 h-10 border border-white rounded-lg flex items-center justify-center group-hover:bg-white group-hover:text-gray-800 transition-all">
                <item.icon className="w-5 h-5" />
              </div>
              <span className="text-xs">{item.label}</span>
            </button>
          ))}
        </nav>

        {/* Right - Menu Items */}
        <div className="hidden md:flex items-center space-x-6">
          <button 
            onClick={() => navigate("/cities")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            Explore
          </button>
          <button 
            onClick={() => navigate("/blog")}
            className="text-white hover:text-gray-300 transition-colors"
          >
            Blog
          </button>
          <Button 
            className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded-full"
            onClick={() => navigate("/globe")}
          >
            GLOBE
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black bg-opacity-90 backdrop-blur-md">
          <div className="p-4 space-y-4">
            {navItems.map((item, index) => (
              <button
                key={index}
                onClick={() => {
                  navigate(item.path);
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center space-x-3 text-white w-full p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            ))}
            <div className="border-t border-gray-600 pt-4 space-y-2">
              <button 
                onClick={() => navigate("/cities")}
                className="block text-white w-full text-left p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
              >
                Explore
              </button>
              <button 
                onClick={() => navigate("/blog")}
                className="block text-white w-full text-left p-2 hover:bg-white hover:bg-opacity-10 rounded-lg transition-colors"
              >
                Blog
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;