import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-24 border-t border-base-300/40">
      <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="text-xl font-bold">Colorant</div>
          <p className="text-base-content/60 mt-2">© 2022–2025 Colorant. All rights reserved.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Policies</div>
          <ul className="space-y-1 text-base-content/70">
            <li><Link to="#">Privacy Policy</Link></li>
            <li><Link to="#">Terms of Service</Link></li>
            <li><Link to="#">EULA</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Socials</div>
          <ul className="space-y-1 text-base-content/70">
            <li><Link to="#">Join our Discord</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
            <li><Link to="#">Follow us on X</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
