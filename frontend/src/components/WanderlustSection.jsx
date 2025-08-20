import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, BookOpen } from "lucide-react";
import { useNavigate } from "react-router-dom";

const WanderlustSection = () => {
  const navigate = useNavigate();
  
  const cityImages = [
    {
      name: "Paris",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "New York",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "Tokyo",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    },
    {
      name: "London",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Wanderlust Diaries Section */}
        <Card className="bg-white shadow-xl rounded-2xl overflow-hidden mb-16">
          <CardContent className="p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center space-x-3 mb-6">
                  <BookOpen className="w-8 h-8 text-blue-500" />
                  <h2 className="text-4xl font-bold text-gray-800">
                    Wanderlust Diaries
                  </h2>
                </div>
                
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Embark on a journey through 'Wanderlust Diaries' or delve into the 'Globetrotter Tales' 
                  to discover captivating travel stories. From 'Adventures Around the World' to 'Discovering 
                  the World Through My Lens,' these 'Travel Chronicles' offer a glimpse into diverse cultures 
                  and breathtaking landscapes. Whether you're seeking 'Travel Tips & Inspiration' or simply 
                  yearning for 'Miles to Go Before I Sleep,' these travel blogs will ignite your wanderlust 
                  and inspire your next adventure.
                </p>
                
                <Button
                  onClick={() => navigate("/blog")}
                  className="bg-blue-500 hover:bg-blue-600 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Read More..
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {cityImages.map((city, index) => (
                  <div
                    key={index}
                    className="group cursor-pointer rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
                    onClick={() => navigate(`/city/${city.name.toLowerCase()}`)}
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={city.image}
                        alt={city.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-20 transition-all">
                        <div className="absolute bottom-2 left-2">
                          <span className="text-white text-sm font-semibold">
                            {city.name}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* OG Drive and Listen Section */}
        <Card className="bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600 text-white shadow-xl rounded-2xl overflow-hidden">
          <CardContent className="p-12 text-center">
            <h2 className="text-4xl font-bold mb-6">
              OG Drive and Listen
            </h2>
            <p className="text-xl leading-relaxed mb-8 max-w-4xl mx-auto">
              Experience travel from every perspective. Choose your mode of transport: drive, cycle, 
              train, walk, or even drone! Explore the world through captivating travel vlogs and 
              stunning time-lapse videos.
            </p>
            <Button
              onClick={() => navigate("/og")}
              className="bg-white hover:bg-gray-100 text-gray-800 font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Begin Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </CardContent>
        </Card>

        {/* Final CTA */}
        <div className="text-center mt-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Ready to start your adventure?
          </h2>
          <Button
            onClick={() => navigate("/city")}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold text-2xl px-12 py-6 rounded-full shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Start Here
            <ArrowRight className="w-6 h-6 ml-3" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default WanderlustSection;