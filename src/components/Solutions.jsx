import React from "react";
import { FaBolt, FaPlug, FaMouse } from "react-icons/fa";

const Solutions = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold">Explore Our Solutions</h2>
        <p className="text-base-content/70 max-w-2xl mx-auto mt-2">
          Advanced technology infrastructure designed for professional gaming environments
        </p>
      </div>

      <div className="card bg-base-200/40 border border-base-300/40 p-8 rounded-2xl">
        <div className="badge badge-primary badge-outline w-fit mb-3">Simpler Solution</div>
        <h3 className="text-2xl md:text-3xl font-bold">Single PC System</h3>
        <p className="text-base-content/70 mt-2 max-w-2xl">
          Optimized single-system solution with enhanced performance capabilities – designed for streamlined professional gaming setups
        </p>

        <div className="grid md:grid-cols-3 gap-4 mt-6">
          <div className="card bg-base-100/10 border border-base-300/40 p-5 rounded-xl">
            <div className="flex items-start gap-3">
              <FaMouse className="mt-1 text-purple-400"/>
              <div>
                <h4 className="font-semibold">Semi Hardware Solution</h4>
                <p className="text-sm text-base-content/70">External USB device recognized as a standard mouse for seamless operation.</p>
              </div>
            </div>
          </div>
          <div className="card bg-base-100/10 border border-base-300/40 p-5 rounded-xl">
            <div className="flex items-start gap-3">
              <FaBolt className="mt-1 text-fuchsia-400"/>
              <div>
                <h4 className="font-semibold">Zero Latency</h4>
                <p className="text-sm text-base-content/70">Immediate processing with no delay for competitive gaming environments.</p>
              </div>
            </div>
          </div>
          <div className="card bg-base-100/10 border border-base-300/40 p-5 rounded-xl">
            <div className="flex items-start gap-3">
              <FaPlug className="mt-1 text-pink-400"/>
              <div>
                <h4 className="font-semibold">Plug and Play Setup</h4>
                <p className="text-sm text-base-content/70">Simplified installation with minimal requirements, even easier than our dual-PC solution.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button className="btn btn-outline">Check Requirements</button>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
