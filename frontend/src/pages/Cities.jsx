import React, { useState } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Search, MapPin, Star, Play, Filter } from "lucide-react";

const Cities = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContinent, setSelectedContinent] = useState("All");
  
  const cities = [
    {
      name: "Tokyo",
      country: "Japan",
      continent: "Asia",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.8,
      drives: 1240,
      description: "Experience the bustling streets of Japan's capital city."
    },
    {
      name: "New York",
      country: "USA",
      continent: "North America", 
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.9,
      drives: 2100,
      description: "Drive through the city that never sleeps."
    },
    {
      name: "Paris",
      country: "France",
      continent: "Europe",
      image: "https://images.unsplash.com/photo-1502602898536-47ad22581b52?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.7,
      drives: 890,
      description: "Cruise through the romantic streets of the City of Light."
    },
    {
      name: "London",
      country: "UK",
      continent: "Europe",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.6,
      drives: 1560,
      description: "Explore the historic streets of Britain's capital."
    },
    {
      name: "Sydney",
      country: "Australia",
      continent: "Oceania",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.5,
      drives: 720,
      description: "Drive along Sydney's beautiful harbor and beaches."
    },
    {
      name: "Dubai",
      country: "UAE",
      continent: "Asia",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      rating: 4.4,
      drives: 430,
      description: "Experience the futuristic skyline of the desert metropolis."
    }
  ];

  const continents = ["All", "Asia", "Europe", "North America", "South America", "Africa", "Oceania"];

  const filteredCities = cities.filter(city => {
    const matchesSearch = city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         city.country.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesContinent = selectedContinent === "All" || city.continent === selectedContinent;
    return matchesSearch && matchesContinent;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">
            Explore Cities Worldwide
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Discover amazing destinations from around the globe. Each city offers a unique 
            driving experience with local radio stations and authentic street views.
          </p>
          
          {/* Search and Filter */}
          <div className="flex flex-col lg:flex-row gap-4 max-w-4xl mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search cities, countries..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 pr-4 py-4 text-lg rounded-full border-0 shadow-lg"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select 
                value={selectedContinent}
                onChange={(e) => setSelectedContinent(e.target.value)}
                className="pl-12 pr-8 py-4 text-lg rounded-full border-0 shadow-lg bg-white appearance-none cursor-pointer min-w-48"
              >
                {continents.map(continent => (
                  <option key={continent} value={continent}>{continent}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              {filteredCities.length} Cities Found
            </h2>
            <div className="text-gray-600">
              Sorted by popularity
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCities.map((city, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
                    <div className="absolute top-4 right-4">
                      <Button
                        size="sm"
                        className="bg-white bg-opacity-90 hover:bg-white text-gray-800 rounded-full w-12 h-12 p-0 shadow-lg"
                      >
                        <Play className="w-5 h-5 ml-1" />
                      </Button>
                    </div>
                    <div className="absolute bottom-4 left-4 text-white">
                      <div className="flex items-center space-x-2 mb-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm opacity-90">{city.country}</span>
                      </div>
                      <h3 className="text-2xl font-bold">{city.name}</h3>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {city.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold text-gray-700">{city.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">{city.drives.toLocaleString()} drives</span>
                    </div>
                    <Button
                      size="sm"
                      className="bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold px-4"
                    >
                      Explore
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredCities.length === 0 && (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-600 mb-2">No cities found</h3>
                <p className="text-gray-500">
                  Try adjusting your search or filter criteria to find cities.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cities;