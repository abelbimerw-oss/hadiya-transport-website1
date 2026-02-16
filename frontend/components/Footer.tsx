
import React from 'react';
import { Link } from 'react-router-dom';
import { LOGO_URL, DEFAULT_LOGO_SVG } from '../App';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-white p-1 rounded-full mr-3">
                <img 
                  src={LOGO_URL} 
                  alt="Logo" 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = DEFAULT_LOGO_SVG;
                  }}
                />
              </div>
              <span className="font-bold text-xl tracking-tight">CE Transport & Road Bureau</span>
            </div>
            <p className="text-gray-400 max-w-md">
              Committed to providing safe, reliable, and efficient transportation infrastructure for the citizens of Central Ethiopia Regional State.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/news" className="text-gray-400 hover:text-white transition-colors">Latest News</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors">Services</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Bureau Info</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <i className="fa-solid fa-location-dot mt-1 mr-3 text-blue-400"></i>
                <span>Regional Headquarters, Central Ethiopia</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-phone mr-3 text-blue-400"></i>
                <span>+251 123 456 789</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-envelope mr-3 text-blue-400"></i>
                <span>info@ce-transport.gov.et</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Central Ethiopia Regional State Transport & Road Development Bureau.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
              <i className="fa-brands fa-facebook-f text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
              <i className="fa-brands fa-twitter text-lg"></i>
            </a>
            <a href="#" className="text-gray-500 hover:text-blue-400 transition-colors">
              <i className="fa-brands fa-linkedin-in text-lg"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
