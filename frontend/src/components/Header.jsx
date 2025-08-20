import React, { useState } from "react";
import { Button } from "./ui/button";
import { ChevronDown, Github, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();
  const [activeDropdown, setActiveDropdown] = useState(null);

  const navItems = [
    {
      name: "Product",
      hasDropdown: true,
      items: ["Workflow Editor", "Integrations", "AI Agents", "Templates"]
    },
    {
      name: "Use cases",
      hasDropdown: true,
      items: ["IT Operations", "Security Operations", "Development", "Sales & Marketing"]
    },
    {
      name: "Docs",
      hasDropdown: true,
      items: ["Getting Started", "API Reference", "Tutorials", "Examples"]
    },
    {
      name: "Community",
      hasDropdown: true,
      items: ["Discord", "Forum", "GitHub", "Blog"]
    },
    { name: "Enterprise", hasDropdown: false },
    { name: "Pricing", hasDropdown: false }
  ];

  return (
    <header className="bg-black border-b border-gray-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="bg-orange-500 rounded-lg p-2">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xl font-bold">n8n</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setActiveDropdown(item.name)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="flex items-center space-x-1 text-gray-300 hover:text-white transition-colors duration-200">
                <span>{item.name}</span>
                {item.hasDropdown && (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>
              
              {item.hasDropdown && activeDropdown === item.name && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-gray-900 border border-gray-800 rounded-lg shadow-lg py-2 z-50">
                  {item.items.map((subItem) => (
                    <a
                      key={subItem}
                      href="#"
                      className="block px-4 py-2 text-gray-300 hover:text-white hover:bg-gray-800 transition-colors duration-200"
                    >
                      {subItem}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center space-x-4">
          {/* GitHub */}
          <div className="hidden md:flex items-center space-x-2 text-gray-300">
            <Github className="w-5 h-5" />
            <span className="text-sm">130,938</span>
          </div>
          
          {/* Sign in */}
          <Button
            variant="ghost"
            className="text-gray-300 hover:text-white"
          >
            Sign in
          </Button>
          
          {/* Get Started */}
          <Button
            className="bg-orange-500 hover:bg-orange-600 text-white px-6"
            onClick={() => navigate("/editor")}
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;