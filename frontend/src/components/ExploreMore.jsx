import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Globe, 
  Headphones, 
  Eye, 
  Gamepad2,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const ExploreMore = () => {
  const navigate = useNavigate();
  
  const exploreItems = [
    {
      icon: Globe,
      title: "Explore the Globe!",
      description: "Discover hidden gems & travel inspiration through the eyes of your fellow travelers.",
      image: "https://images.unsplash.com/photo-1502134249126-9f3755a50d78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      buttonText: "Explore",
      path: "/globe",
      bgColor: "bg-gradient-to-br from-blue-500 to-purple-600"
    },
    {
      icon: Headphones,
      title: "Listen & Relax",
      description: "Destress from everyday routine. Sit back and relax with mesmerizing videos.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      buttonText: "Explore",
      path: "/relax",
      bgColor: "bg-gradient-to-br from-green-500 to-teal-600"
    },
    {
      icon: Eye,
      title: "Point of View",
      description: "Explore Life Through Others' Eyes with our point of view POV Video Site.",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      buttonText: "Explore",
      path: "/pov",
      bgColor: "bg-gradient-to-br from-orange-500 to-red-600"
    },
    {
      icon: Gamepad2,
      title: "Play the Game!",
      description: "Beat the clock and guess the city! Compete with friends and see who knows the world best.",
      image: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      buttonText: "Play",
      path: "/game",
      bgColor: "bg-gradient-to-br from-pink-500 to-rose-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-4">
          Explore More
        </h2>
        <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
          Discover the world through different perspectives and experiences
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {exploreItems.map((item, index) => (
            <Card
              key={index}
              className="group cursor-pointer hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              onClick={() => navigate(item.path)}
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute inset-0 ${item.bgColor} opacity-80 group-hover:opacity-70 transition-opacity`}>
                  <div className="absolute top-4 left-4">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {item.description}
                </p>
                <Button
                  className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-2 px-4 rounded-full transition-all duration-300 group-hover:bg-blue-600"
                >
                  {item.buttonText}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreMore;