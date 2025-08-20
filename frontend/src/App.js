import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import StartHere from "./pages/StartHere";
import GuessAndPlay from "./pages/GuessAndPlay";
import ListenAndRelax from "./pages/ListenAndRelax";
import Cities from "./pages/Cities";
import Blog from "./pages/Blog";
import { Toaster } from "./components/ui/sonner";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/city" element={<StartHere />} />
          <Route path="/game" element={<GuessAndPlay />} />
          <Route path="/relax" element={<ListenAndRelax />} />
          <Route path="/cities" element={<Cities />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;