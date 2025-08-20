import React from "react";
import { Card, CardContent } from "./ui/card";
import { 
  Server, 
  Shield, 
  Code, 
  TrendingUp, 
  User,
  Play
} from "lucide-react";

const UseCases = () => {
  const useCases = [
    {
      title: "IT Ops",
      description: "can",
      feature: "On-board new employees",
      icon: Server,
      bgColor: "bg-purple-600/20",
      borderColor: "border-purple-500/30"
    },
    {
      title: "Sec Ops",
      description: "can",
      feature: "Enrich security incident tickets",
      icon: Shield,
      bgColor: "bg-blue-600/20",
      borderColor: "border-blue-500/30"
    },
    {
      title: "Dev Ops",
      description: "can",
      feature: "Convert natural language into API calls",
      icon: Code,
      bgColor: "bg-green-600/20",
      borderColor: "border-green-500/30"
    },
    {
      title: "Sales",
      description: "can",
      feature: "Generate customer insights from reviews",
      icon: TrendingUp,
      bgColor: "bg-pink-600/20",
      borderColor: "border-pink-500/30"
    },
    {
      title: "You",
      description: "can",
      feature: "Watch this video to hear our pitch",
      icon: User,
      bgColor: "bg-orange-600/20",
      borderColor: "border-orange-500/30",
      hasVideo: true
    }
  ];

  return (
    <section className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {useCases.map((useCase, index) => (
            <Card
              key={index}
              className={`${useCase.bgColor} ${useCase.borderColor} border bg-gradient-to-br from-gray-900/50 to-gray-950/80 hover:scale-105 transition-all duration-300 cursor-pointer group`}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-3">
                  <useCase.icon className="w-6 h-6 text-white" />
                  <h3 className="text-white font-semibold text-lg">
                    {useCase.title}
                  </h3>
                </div>
                
                <p className="text-gray-400 text-sm">
                  {useCase.description}
                </p>
                
                <div className="space-y-3">
                  {useCase.hasVideo ? (
                    <div className="flex items-center space-x-2 text-orange-400 group-hover:text-orange-300 transition-colors">
                      <Play className="w-4 h-4" />
                      <span className="text-sm font-medium">{useCase.feature}</span>
                    </div>
                  ) : (
                    <p className="text-white text-sm font-medium">
                      ⚡ {useCase.feature}
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;