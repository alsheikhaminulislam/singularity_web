import React from "react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-20">
      <div className="card bg-base-200/40 border border-base-300/40 p-10 rounded-2xl text-center">
        <h3 className="text-2xl md:text-3xl font-extrabold">Ready to Experience <span className="text-primary">Colorant</span>?</h3>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
          Join hundreds of users leveraging our advanced color detection and AI technology. Take your gaming performance to the next level with real-time insights and a seamless setup process.
        </p>
        <Link to="/get-started" className="btn btn-primary mt-6">Get Started Now</Link>
      </div>
    </section>
  );
};

export default CTA;
