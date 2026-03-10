import React from "react";
import Hero from "../components/Hero";
import Solutions from "../components/Solutions";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

const Home = () => {
  return (
    <main className="min-h-screen bg-base-300/20">
      <Hero />
      <Solutions />
      {/* <Testimonials /> */}
      <CTA />
    </main>
  );
};

export default Home;
