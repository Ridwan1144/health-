import React from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { ArrowRight, Clock, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BlogSection = () => {
  const navigate = useNavigate();
  
  const blogPosts = [
    {
      title: "7 Incredible Road Trips for Foodies and Wine Lovers",
      excerpt: "Discover the world's most delicious destinations through these carefully curated road trip routes that combine scenic beauty with culinary excellence.",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Sarah Johnson",
      readTime: "8 min read",
      category: "Food & Travel"
    },
    {
      title: "7 Top-Rated Backpacks for Adventure Travelers",
      excerpt: "Essential gear review for the modern adventurer. We've tested the best backpacks that will keep up with your wildest travel dreams.",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Mike Chen",
      readTime: "6 min read",
      category: "Gear Guide"
    },
    {
      title: "5 Off-the-Beaten-Path Wildlife Safaris Around the World",
      excerpt: "Experience nature's most spectacular shows in locations that most travelers never discover. These hidden safari gems offer unforgettable wildlife encounters.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "Emma Wilson",
      readTime: "10 min read",
      category: "Wildlife"
    },
    {
      title: "8 Mind-Blowing Underwater Wonders for Scuba Divers & Snorkelers",
      excerpt: "Dive into the world's most incredible underwater destinations. From coral reefs to underwater caves, these spots will take your breath away.",
      image: "https://images.unsplash.com/photo-1583212292454-1fe6229603b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      author: "David Rodriguez",
      readTime: "12 min read",
      category: "Underwater"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-2">
              Learn Before You Travel
            </h2>
            <p className="text-xl text-gray-600">
              Expert tips and guides for your next adventure
            </p>
          </div>
          <Button
            onClick={() => navigate("/blog")}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-3 rounded-full"
          >
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {blogPosts.map((post, index) => (
            <Card
              key={index}
              className="group cursor-pointer hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              onClick={() => navigate(`/blog/${post.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}`)}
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

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Button
            onClick={() => navigate("/blog")}
            className="bg-gray-800 hover:bg-gray-700 text-white font-bold text-lg px-8 py-4 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Read More Articles
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;