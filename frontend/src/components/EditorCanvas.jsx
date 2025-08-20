import React, { useState, useRef, useCallback } from "react";
import { 
  Webhook, 
  Code, 
  Mail, 
  Database, 
  MessageSquare,
  Calendar,
  Globe
} from "lucide-react";

const EditorCanvas = ({ workflow, onNodeClick, selectedNode }) => {
  const [draggedNode, setDraggedNode] = useState(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef(null);

  const getNodeIcon = (type) => {
    const iconMap = {
      webhook: Webhook,
      function: Code,
      email: Mail,
      database: Database,
      slack: MessageSquare,
      schedule: Calendar,
      http: Globe
    };
    return iconMap[type] || Code;
  };

  const getNodeColor = (type) => {
    const colorMap = {
      webhook: "bg-blue-500",
      function: "bg-purple-500", 
      email: "bg-green-500",
      database: "bg-yellow-500",
      slack: "bg-pink-500",
      schedule: "bg-indigo-500",
      http: "bg-orange-500"
    };
    return colorMap[type] || "bg-gray-500";
  };

  const handleNodeMouseDown = (e, node) => {
    e.preventDefault();
    const rect = canvasRef.current.getBoundingClientRect();
    setDragOffset({
      x: e.clientX - rect.left - node.position.x,
      y: e.clientY - rect.top - node.position.y
    });
    setDraggedNode(node);
  };

  const handleMouseMove = useCallback((e) => {
    if (draggedNode && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const newX = e.clientX - rect.left - dragOffset.x;
      const newY = e.clientY - rect.top - dragOffset.y;
      
      // Update node position (in a real app, this would update the workflow state)
      draggedNode.position.x = Math.max(0, newX);
      draggedNode.position.y = Math.max(0, newY);
    }
  }, [draggedNode, dragOffset]);

  const handleMouseUp = useCallback(() => {
    setDraggedNode(null);
    setDragOffset({ x: 0, y: 0 });
  }, []);

  React.useEffect(() => {
    if (draggedNode) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      return () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [draggedNode, handleMouseMove, handleMouseUp]);

  const renderConnections = () => {
    return workflow.connections.map((connection, index) => {
      const fromNode = workflow.nodes.find(n => n.id === connection.from);
      const toNode = workflow.nodes.find(n => n.id === connection.to);
      
      if (!fromNode || !toNode) return null;
      
      const startX = fromNode.position.x + 120;
      const startY = fromNode.position.y + 40;
      const endX = toNode.position.x;
      const endY = toNode.position.y + 40;
      
      const midX = (startX + endX) / 2;
      
      return (
        <svg
          key={index}
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
        >
          <path
            d={`M ${startX} ${startY} C ${midX} ${startY} ${midX} ${endY} ${endX} ${endY}`}
            stroke="#6b7280"
            strokeWidth="2"
            fill="none"
            className="hover:stroke-orange-400 transition-colors"
          />
          <circle
            cx={endX}
            cy={endY}
            r="4"
            fill="#6b7280"
            className="hover:fill-orange-400 transition-colors"
          />
        </svg>
      );
    });
  };

  return (
    <div
      ref={canvasRef}
      className="relative w-full h-full bg-gray-950 overflow-hidden cursor-grab active:cursor-grabbing"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20px 20px, rgba(255, 255, 255, 0.1) 1px, transparent 0),
          radial-gradient(circle at 20px 20px, rgba(255, 255, 255, 0.05) 1px, transparent 0)
        `,
        backgroundSize: "40px 40px, 20px 20px"
      }}
    >
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      
      {/* Connections */}
      {renderConnections()}
      
      {/* Nodes */}
      {workflow.nodes.map((node) => {
        const IconComponent = getNodeIcon(node.type);
        const nodeColor = getNodeColor(node.type);
        const isSelected = selectedNode?.id === node.id;
        
        return (
          <div
            key={node.id}
            className={`absolute bg-gray-800 border-2 rounded-lg p-4 cursor-pointer select-none transform hover:scale-105 transition-all duration-200 ${
              isSelected ? "border-orange-500 shadow-lg shadow-orange-500/25" : "border-gray-600 hover:border-gray-500"
            }`}
            style={{
              left: node.position.x,
              top: node.position.y,
              width: "120px",
              zIndex: isSelected ? 10 : 2
            }}
            onClick={() => onNodeClick(node)}
            onMouseDown={(e) => handleNodeMouseDown(e, node)}
          >
            {/* Node Icon */}
            <div className={`w-8 h-8 ${nodeColor} rounded-md flex items-center justify-center mb-2`}>
              <IconComponent className="w-5 h-5 text-white" />
            </div>
            
            {/* Node Label */}
            <div className="text-white text-sm font-medium leading-tight">
              {node.label}
            </div>
            
            {/* Connection Points */}
            {node.connections.length > 0 && (
              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2">
                <div className="w-3 h-3 bg-gray-500 rounded-full border-2 border-gray-800" />
              </div>
            )}
            
            <div className="absolute left-0 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-3 h-3 bg-gray-500 rounded-full border-2 border-gray-800" />
            </div>
          </div>
        );
      })}
      
      {/* Canvas Instructions */}
      <div className="absolute top-4 left-4 text-gray-400 text-sm">
        <p>Click nodes to configure • Drag to move • Use + to add new nodes</p>
      </div>
    </div>
  );
};

export default EditorCanvas;