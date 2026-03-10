import React from "react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-10 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 card bg-base-200/40 border border-base-300/40 p-8 rounded-2xl">
        <div className="badge badge-secondary w-fit mb-4">New</div>
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Next Generation Gaming with the new
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-purple-400 to-pink-500"> Colorant</span>
        </h1>
        <p className="mt-4 text-base-content/70 max-w-xl">
          Elevate your gameplay with precision hardware-integrated aim assistance powered by revolutionary vision recognition technologies.
        </p>
        <Link to="/get-started" className="btn btn-primary mt-6 shadow-[0_0_20px_#7c3aed40]">Join Colorant Now!</Link>
        <div className="stats bg-base-100/20 border border-base-300/40 rounded-xl mt-6 w-full shadow-sm">
          <div className="stat">
            <div className="stat-title">Clients</div>
            <div className="stat-value text-2xl">500+</div>
          </div>
          <div className="stat">
            <div className="stat-title">Satisfaction</div>
            <div className="stat-value text-2xl">99.9%</div>
          </div>
          <div className="stat">
            <div className="stat-title">Support</div>
            <div className="stat-value text-2xl">24/7</div>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="card bg-base-200/40 border border-base-300/40 p-5 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="badge badge-outline">Security</div>
            <p className="text-sm text-base-content/70">Military-grade protection systems ensuring safety and privacy.</p>
          </div>
        </div>
        <div className="card bg-base-200/40 border border-base-300/40 p-5 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="badge badge-outline">Performance</div>
            <p className="text-sm text-base-content/70">Ultra-low latency with minimal system usage & optimizations for maximum performance.</p>
          </div>
        </div>
        <div className="card bg-base-200/40 border border-base-300/40 p-5 rounded-2xl">
          <div className="flex items-start gap-3">
            <div className="badge badge-outline">Customizability</div>
            <p className="text-sm text-base-content/70">Configure every aspect to match your specific needs with personalized gaming profiles.</p>
          </div>
        </div>
        <div className="card bg-base-200/40 border border-base-300/40 p-5 rounded-2xl">
          <div className="flex items-center justify-between">
            <div>
              <div className="badge badge-outline mb-1">Menu Demo</div>
              <p className="text-sm text-base-content/70">Explore Colorant User Interface</p>
            </div>
            <span className="text-purple-400">→</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
