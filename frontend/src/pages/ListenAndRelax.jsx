import React, { useState } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Play, Pause, Volume2, Heart, Share2 } from "lucide-react";

const ListenAndRelax = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);

  const relaxingVideos = [
    {
      title: "Peaceful Mountain Drive",
      location: "Swiss Alps, Switzerland",
      duration: "45:30",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Experience the serenity of winding mountain roads through the breathtaking Swiss countryside.",
      mood: "Peaceful"
    },
    {
      title: "Coastal Highway Sunset",
      location: "Pacific Coast, California",
      duration: "38:15",
      thumbnail: "https://images.unsplash.com/photo-1516571748831-5d81767b788d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Cruise along the stunning Pacific coastline as the sun sets over the horizon.",
      mood: "Romantic"
    },
    {
      title: "Forest Road Journey",
      location: "Black Forest, Germany",
      duration: "52:20",
      thumbnail: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Immerse yourself in the tranquil sounds of nature on this forest drive.",
      mood: "Meditative"
    },
    {
      title: "Desert Highway Stars",
      location: "Atacama Desert, Chile",
      duration: "41:45",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Drive through the world's driest desert under a canopy of brilliant stars.",
      mood: "Mystical"
    },
    {
      title: "Countryside Rain Drive",
      location: "Tuscany, Italy",
      duration: "36:40",
      thumbnail: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Relax to the gentle patter of rain on rolling hills and vineyards.",
      mood: "Cozy"
    },
    {
      title: "City Lights Evening",
      location: "Tokyo, Japan",
      duration: "43:12",
      thumbnail: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      description: "Experience the mesmerizing glow of city lights in bustling Tokyo.",
      mood: "Urban"
    }
  ];

  const moods = ["All", "Peaceful", "Romantic", "Meditative", "Mystical", "Cozy", "Urban"];
  const [selectedMood, setSelectedMood] = useState("All");

  const filteredVideos = selectedMood === "All" 
    ? relaxingVideos 
    : relaxingVideos.filter(video => video.mood === selectedMood);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center text-white mb-12">
            <h1 className="text-5xl font-bold mb-6">Listen & Relax</h1>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Unwind with our collection of peaceful driving videos designed to help you 
              destress and find your inner calm.
            </p>
          </div>

          {/* Featured Video Player */}
          <Card className="bg-black mb-12 overflow-hidden">
            <div className="relative aspect-video">
              <img
                src={relaxingVideos[currentVideo].thumbnail}
                alt={relaxingVideos[currentVideo].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <Button
                  onClick={togglePlay}
                  className="w-20 h-20 bg-white bg-opacity-90 hover:bg-white text-gray-800 rounded-full p-0 shadow-2xl transform hover:scale-110 transition-all duration-300"
                >
                  {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                </Button>
              </div>
              
              {/* Video Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/50 to-transparent p-6 text-white">
                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{relaxingVideos[currentVideo].title}</h2>
                    <p className="text-lg opacity-90 mb-1">{relaxingVideos[currentVideo].location}</p>
                    <p className="opacity-75">{relaxingVideos[currentVideo].description}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                      <Heart className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                      <Share2 className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-white hover:bg-white hover:bg-opacity-20">
                      <Volume2 className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Mood Filter */}
          <div className="flex flex-wrap gap-3 mb-8 justify-center">
            {moods.map((mood) => (
              <Button
                key={mood}
                onClick={() => setSelectedMood(mood)}
                variant={selectedMood === mood ? "default" : "outline"}
                className={`rounded-full px-6 py-2 ${
                  selectedMood === mood
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "border-gray-600 text-gray-300 hover:bg-gray-800"
                }`}
              >
                {mood}
              </Button>
            ))}
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video, index) => (
              <Card
                key={index}
                className={`group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden ${
                  currentVideo === relaxingVideos.indexOf(video) ? "ring-2 ring-blue-500" : ""
                }`}
                onClick={() => {
                  setCurrentVideo(relaxingVideos.indexOf(video));
                  setIsPlaying(false);
                }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-40 transition-all">
                    <div className="absolute top-4 right-4">
                      <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                        {video.duration}
                      </span>
                    </div>
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                        {video.mood}
                      </span>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-white bg-opacity-90 rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-gray-800 ml-1" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-4 bg-gray-800 text-white">
                  <h3 className="text-lg font-bold mb-2 group-hover:text-blue-400 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-2">{video.location}</p>
                  <p className="text-sm text-gray-300 leading-relaxed line-clamp-2">
                    {video.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ListenAndRelax;