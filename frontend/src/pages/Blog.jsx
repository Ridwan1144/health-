import React, { useState } from "react";
import Header from "../components/Header";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent } from "../components/ui/card";
import { Search, Clock, User, ArrowRight, Tag } from "lucide-react";

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  
  const blogPosts = [
    {
      title: "7 Incredible Road Trips for Foodies and Wine Lovers",
      excerpt: "Discover the world's most delicious destinations through these carefully curated road trip routes that combine scenic beauty with culinary excellence. From Tuscany's rolling vineyards to Napa Valley's world-class wineries.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Sarah Johnson",
      readTime: "8 min read",
      date: "2025-01-15",
      category: "Food & Travel",
      featured: true
    },
    {
      title: "7 Top-Rated Backpacks for Adventure Travelers",
      excerpt: "Essential gear review for the modern adventurer. We've tested the best backpacks that will keep up with your wildest travel dreams, from ultralight hiking packs to tech-friendly travel companions.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Mike Chen",
      readTime: "6 min read",
      date: "2025-01-12",
      category: "Gear Guide",
      featured: false
    },
    {
      title: "5 Off-the-Beaten-Path Wildlife Safaris Around the World",
      excerpt: "Experience nature's most spectacular shows in locations that most travelers never discover. These hidden safari gems offer unforgettable wildlife encounters without the crowds.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Emma Wilson",
      readTime: "10 min read",
      date: "2025-01-10",
      category: "Wildlife",
      featured: true
    },
    {
      title: "8 Mind-Blowing Underwater Wonders for Scuba Divers & Snorkelers",
      excerpt: "Dive into the world's most incredible underwater destinations. From vibrant coral reefs to mysterious underwater caves, these spots will take your breath away (in the best possible way).",
      image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "David Rodriguez",
      readTime: "12 min read",
      date: "2025-01-08",
      category: "Underwater",
      featured: false
    },
    {
      title: "Digital Nomad's Guide to Southeast Asia",
      excerpt: "Work remotely while exploring the stunning landscapes and rich cultures of Southeast Asia. Complete with internet speeds, coworking spaces, and cost breakdowns.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Alex Kim",
      readTime: "15 min read",
      date: "2025-01-05",
      category: "Digital Nomad",
      featured: false
    },
    {
      title: "Hidden Gems of Eastern Europe: A Cultural Journey",
      excerpt: "Discover the lesser-known treasures of Eastern Europe, from medieval castles in Romania to thermal baths in Budapest. A complete cultural immersion guide.",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Petra Novak",
      readTime: "9 min read",
      date: "2025-01-03",
      category: "Culture",
      featured: true
    }
  ];

  const categories = ["All", "Food & Travel", "Gear Guide", "Wildlife", "Underwater", "Digital Nomad", "Culture"];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-purple-600 via-blue-600 to-teal-600">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">
            Travel Stories & Guides
          </h1>
          <p className="text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Discover inspiring travel stories, practical guides, and expert tips to fuel your wanderlust 
            and help you plan unforgettable adventures around the world.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search articles, destinations, tips..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 pr-4 py-4 text-lg rounded-full border-0 shadow-lg"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => setSelectedCategory(category)}
                variant={selectedCategory === category ? "default" : "outline"}
                className={`rounded-full px-6 py-2 ${
                  selectedCategory === category
                    ? "bg-white text-gray-800 hover:bg-gray-100"
                    : "border-white text-white hover:bg-white hover:text-gray-800"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Featured Articles</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredPosts.map((post, index) => (
                <Card
                  key={index}
                  className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-blue-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                    <div className="absolute top-4 right-4">
                      <span className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                        <Tag className="w-3 h-3 inline mr-1" />
                        {post.category}
                      </span>
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="text-blue-500 hover:text-blue-600 p-0"
                      >
                        Read More <ArrowRight className="w-4 h-4 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">Latest Articles</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post, index) => (
              <Card
                key={index}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white bg-opacity-90 text-gray-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center space-x-2">
                      <User className="w-3 h-3" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-600 mb-2">No articles found</h3>
                <p className="text-gray-500">
                  Try adjusting your search terms or browse different categories.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;