import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import WorkflowEditor from "./pages/WorkflowEditor";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/editor" element={<WorkflowEditor />} />
          <Route path="/workflows" element={<WorkflowEditor />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;