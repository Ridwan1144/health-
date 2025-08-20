import React, { useState, useEffect } from "react";
import { Card, CardContent } from "./ui/card";

const Statistics = () => {
  const [stats, setStats] = useState({
    cities: 0,
    countries: 0,
    videos: 0,
    radios: 0
  });

  useEffect(() => {
    // Animate numbers counting up
    const targetStats = {
      cities: 487,
      countries: 94,
      videos: 1250,
      radios: 340
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = duration / steps;

    let step = 0;
    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setStats({
        cities: Math.floor(targetStats.cities * progress),
        countries: Math.floor(targetStats.countries * progress),
        videos: Math.floor(targetStats.videos * progress),
        radios: Math.floor(targetStats.radios * progress)
      });

      if (step >= steps) {
        clearInterval(timer);
        setStats(targetStats);
      }
    }, increment);

    return () => clearInterval(timer);
  }, []);

  const statsData = [
    { label: "Cities", value: stats.cities, color: "text-blue-500" },
    { label: "Countries", value: stats.countries, color: "text-green-500" },
    { label: "Curated Videos", value: stats.videos, color: "text-orange-500" },
    { label: "Curated Radios", value: stats.radios, color: "text-purple-500" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsData.map((stat, index) => (
            <Card key={index} className="text-center bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardContent className="p-8">
                <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-gray-600 font-semibold text-lg">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;