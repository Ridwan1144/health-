import React, { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { 
  X, 
  Settings, 
  Code, 
  Play, 
  Info,
  AlertCircle,
  CheckCircle
} from "lucide-react";

const PropertiesPanel = ({ node, onClose }) => {
  const [nodeData, setNodeData] = useState(node.data || {});
  const [testResult, setTestResult] = useState(null);

  const handleInputChange = (key, value) => {
    setNodeData(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleTest = () => {
    // Mock test functionality
    setTestResult({
      status: "success",
      message: "Node executed successfully",
      data: { result: "Sample output data" }
    });
  };

  const renderNodeConfig = () => {
    switch (node.type) {
      case "webhook":
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300">HTTP Method</Label>
              <select 
                className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
                value={nodeData.method || "POST"}
                onChange={(e) => handleInputChange("method", e.target.value)}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>
            <div>
              <Label className="text-gray-300">Path</Label>
              <Input
                placeholder="/webhook/path"
                value={nodeData.path || ""}
                onChange={(e) => handleInputChange("path", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
          </div>
        );
        
      case "function":
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300">JavaScript Code</Label>
              <Textarea
                placeholder="// Write your JavaScript code here
return items.map(item => {
  return {
    json: {
      ...item.json,
      processed: true
    }
  };
});"
                value={nodeData.code || ""}
                onChange={(e) => handleInputChange("code", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white font-mono text-sm h-32"
              />
            </div>
          </div>
        );
        
      case "email":
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300">To</Label>
              <Input
                placeholder="recipient@example.com"
                value={nodeData.to || ""}
                onChange={(e) => handleInputChange("to", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div>
              <Label className="text-gray-300">Subject</Label>
              <Input
                placeholder="Email subject"
                value={nodeData.subject || ""}
                onChange={(e) => handleInputChange("subject", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
            <div>
              <Label className="text-gray-300">Body</Label>
              <Textarea
                placeholder="Email body content"
                value={nodeData.body || ""}
                onChange={(e) => handleInputChange("body", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white h-24"
              />
            </div>
          </div>
        );
        
      case "database":
        return (
          <div className="space-y-4">
            <div>
              <Label className="text-gray-300">Operation</Label>
              <select 
                className="w-full mt-1 p-2 bg-gray-800 border border-gray-700 rounded-md text-white"
                value={nodeData.operation || "select"}
                onChange={(e) => handleInputChange("operation", e.target.value)}
              >
                <option value="select">SELECT</option>
                <option value="insert">INSERT</option>
                <option value="update">UPDATE</option>
                <option value="delete">DELETE</option>
              </select>
            </div>
            <div>
              <Label className="text-gray-300">Table</Label>
              <Input
                placeholder="table_name"
                value={nodeData.table || ""}
                onChange={(e) => handleInputChange("table", e.target.value)}
                className="bg-gray-800 border-gray-700 text-white"
              />
            </div>
          </div>
        );
        
      default:
        return (
          <div className="text-gray-400 text-center py-8">
            <Settings className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No configuration available for this node type.</p>
          </div>
        );
    }
  };

  return (
    <div className="w-80 bg-gray-900 border-l border-gray-800 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-gray-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-orange-500 rounded-md flex items-center justify-center">
            <Code className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">{node.label}</h3>
            <p className="text-gray-400 text-xs">{node.type}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="text-gray-400 hover:text-white p-1"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        <Tabs defaultValue="settings" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gray-800 m-4">
            <TabsTrigger value="settings" className="text-xs">Settings</TabsTrigger>
            <TabsTrigger value="test" className="text-xs">Test</TabsTrigger>
            <TabsTrigger value="info" className="text-xs">Info</TabsTrigger>
          </TabsList>
          
          <TabsContent value="settings" className="px-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm">Configuration</CardTitle>
              </CardHeader>
              <CardContent>
                {renderNodeConfig()}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="test" className="px-4 space-y-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm">Test Node</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button
                  onClick={handleTest}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Execute Node
                </Button>
                
                {testResult && (
                  <div className={`p-3 rounded-md ${
                    testResult.status === "success" 
                      ? "bg-green-900/50 border border-green-700" 
                      : "bg-red-900/50 border border-red-700"
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                      {testResult.status === "success" ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-red-400" />
                      )}
                      <span className={`text-sm font-medium ${
                        testResult.status === "success" ? "text-green-400" : "text-red-400"
                      }`}>
                        {testResult.message}
                      </span>
                    </div>
                    {testResult.data && (
                      <pre className="text-xs text-gray-300 bg-gray-800 p-2 rounded mt-2 overflow-x-auto">
                        {JSON.stringify(testResult.data, null, 2)}
                      </pre>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="info" className="px-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader className="pb-3">
                <CardTitle className="text-white text-sm flex items-center">
                  <Info className="w-4 h-4 mr-2" />
                  Node Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <Label className="text-gray-400">Type</Label>
                  <p className="text-white">{node.type}</p>
                </div>
                <div>
                  <Label className="text-gray-400">ID</Label>
                  <p className="text-white font-mono text-xs">{node.id}</p>
                </div>
                <div>
                  <Label className="text-gray-400">Position</Label>
                  <p className="text-white">
                    x: {node.position.x}, y: {node.position.y}
                  </p>
                </div>
                <div>
                  <Label className="text-gray-400">Connections</Label>
                  <p className="text-white">{node.connections.length} outgoing</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-gray-800">
        <Button
          variant="outline"
          className="w-full border-gray-600 text-gray-300 hover:bg-gray-800"
        >
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default PropertiesPanel;