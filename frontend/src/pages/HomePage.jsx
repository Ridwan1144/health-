import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import TransportModes from "../components/TransportModes";
import Statistics from "../components/Statistics";
import ExploreMore from "../components/ExploreMore";
import CitiesGallery from "../components/CitiesGallery";
import BlogSection from "../components/BlogSection";
import WanderlustSection from "../components/WanderlustSection";
import CookieConsent from "../components/CookieConsent";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Hero />
      <TransportModes />
      <Statistics />
      <ExploreMore />
      <CitiesGallery />
      <BlogSection />
      <WanderlustSection />
      <CookieConsent />
    </div>
  );
};

export default HomePage;