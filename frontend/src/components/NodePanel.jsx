import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { 
  X, 
  Search, 
  Webhook, 
  Code, 
  Mail, 
  Database, 
  MessageSquare,
  Calendar,
  Globe,
  Github,
  FileSpreadsheet,
  FileText
} from "lucide-react";
import { nodeTypes } from "../data/mockData";

const NodePanel = ({ isOpen, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const getNodeIcon = (type) => {
    const iconMap = {
      webhook: Webhook,
      schedule: Calendar,
      email: Mail,
      http: Globe,
      database: Database,
      function: Code,
      slack: MessageSquare,
      github: Github,
      sheets: FileSpreadsheet,
      notion: FileText
    };
    return iconMap[type] || Code;
  };

  const categories = ["All", ...nodeTypes.map(category => category.category)];

  const filteredNodes = nodeTypes
    .filter(category => selectedCategory === "All" || category.category === selectedCategory)
    .map(category => ({
      ...category,
      nodes: category.nodes.filter(node =>
        node.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
        node.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }))
    .filter(category => category.nodes.length > 0);

  const handleNodeDragStart = (e, node) => {
    e.dataTransfer.setData("application/json", JSON.stringify(node));
  };

  if (!isOpen) return null;

  return (
    <div className="w-80 bg-gray-900 border-r border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <h3 className="text-white font-semibold">Add Node</h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-gray-400 hover:text-white p-1"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Search */}
      <div className="p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input
            placeholder="Search nodes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-4 pb-4">
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className={`text-xs ${
                selectedCategory === category
                  ? "bg-orange-500 hover:bg-orange-600 text-white"
                  : "border-gray-600 text-gray-300 hover:bg-gray-800"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Nodes List */}
      <div className="flex-1 overflow-y-auto">
        {filteredNodes.map((category) => (
          <div key={category.category} className="mb-6">
            <h4 className="text-gray-400 text-sm font-medium px-4 mb-3">
              {category.category}
            </h4>
            <div className="space-y-1">
              {category.nodes.map((node) => {
                const IconComponent = getNodeIcon(node.type);
                return (
                  <div
                    key={node.type}
                    draggable
                    onDragStart={(e) => handleNodeDragStart(e, node)}
                    className="mx-2 p-3 bg-gray-800 hover:bg-gray-750 rounded-lg cursor-grab active:cursor-grabbing transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-500/20 rounded-md flex items-center justify-center">
                        <IconComponent className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="flex-1">
                        <h5 className="text-white text-sm font-medium">
                          {node.label}
                        </h5>
                        <p className="text-gray-400 text-xs mt-1">
                          {node.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <p className="text-gray-400 text-xs">
          Drag nodes to the canvas to add them to your workflow.
        </p>
      </div>
    </div>
  );
};

export default NodePanel;