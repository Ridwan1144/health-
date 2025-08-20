import React from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { 
  Zap, 
  Code2, 
  Cloud, 
  Lock, 
  GitBranch, 
  Bot,
  ArrowRight
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Code2,
      title: "Code or No-Code",
      description: "Write JavaScript functions or use our visual interface. The choice is yours."
    },
    {
      icon: Cloud,
      title: "Self-hosted or Cloud",
      description: "Deploy on your infrastructure or use our managed cloud service."
    },
    {
      icon: Lock,
      title: "Security First",
      description: "End-to-end encryption, SOC 2 compliant, and enterprise-ready security."
    },
    {
      icon: GitBranch,
      title: "Version Control",
      description: "Built-in Git integration for workflow versioning and collaboration."
    },
    {
      icon: Bot,
      title: "AI-Powered",
      description: "Leverage AI agents and language models in your automation workflows."
    },
    {
      icon: Zap,
      title: "400+ Integrations",
      description: "Connect with all your favorite tools and services out of the box."
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-black to-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-6">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Why developers choose <span className="text-orange-500">n8n</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The only workflow automation tool that gives you complete control 
            over your data, code, and integrations.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-gray-900/50 border-gray-800 hover:border-orange-500/30 transition-all duration-300 group"
            >
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center group-hover:bg-orange-500/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h3 className="text-3xl font-bold text-white">
              Ready to automate your workflows?
            </h3>
            <p className="text-lg text-gray-300">
              Join thousands of developers building automation workflows with n8n.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button 
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold"
            >
              Start building for free
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg"
              variant="outline"
              className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-4 text-lg"
            >
              View documentation
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;