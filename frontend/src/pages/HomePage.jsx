import React, { useState } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import UseCases from "../components/UseCases";
import Features from "../components/Features";
import Footer from "../components/Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <UseCases />
      <Features />
      <Footer />
    </div>
  );
};

export default HomePage;