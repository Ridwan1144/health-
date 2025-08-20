import React, { useState, useRef, useCallback } from "react";
import { Button } from "../components/ui/button";
import { 
  Play, 
  Save, 
  Download, 
  Upload, 
  Settings, 
  Plus,
  Zap,
  Database,
  Mail,
  Globe,
  Code,
  Calendar,
  FileText
} from "lucide-react";
import EditorCanvas from "../components/EditorCanvas";
import NodePanel from "../components/NodePanel";
import PropertiesPanel from "../components/PropertiesPanel";
import { mockWorkflowData } from "../data/mockData";

const WorkflowEditor = () => {
  const [selectedNode, setSelectedNode] = useState(null);
  const [workflow, setWorkflow] = useState(mockWorkflowData);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  const handleSave = () => {
    // Mock save functionality
    console.log("Workflow saved");
  };

  const handleExecute = () => {
    // Mock execution
    console.log("Workflow executed");
  };

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Top Toolbar */}
      <div className="bg-gray-900 border-b border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="bg-orange-500 rounded-lg p-2">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">n8n</span>
          </div>
          <span className="text-gray-400">/</span>
          <span className="text-white">My Workflow</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsPanelOpen(!isPanelOpen)}
            className="border-gray-700 text-gray-300 hover:bg-gray-800"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Node
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSave}
            className="border-gray-700 text-gray-300 hover:bg-gray-800"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          <Button
            size="sm"
            onClick={handleExecute}
            className="bg-orange-500 hover:bg-orange-600 text-white"
          >
            <Play className="w-4 h-4 mr-2" />
            Execute
          </Button>
        </div>
      </div>

      {/* Main Editor Area */}
      <div className="flex-1 flex">
        {/* Node Panel */}
        <NodePanel isOpen={isPanelOpen} onClose={() => setIsPanelOpen(false)} />
        
        {/* Canvas */}
        <div className="flex-1">
          <EditorCanvas
            workflow={workflow}
            onNodeClick={handleNodeClick}
            selectedNode={selectedNode}
          />
        </div>
        
        {/* Properties Panel */}
        {selectedNode && (
          <PropertiesPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        )}
      </div>
    </div>
  );
};

export default WorkflowEditor;