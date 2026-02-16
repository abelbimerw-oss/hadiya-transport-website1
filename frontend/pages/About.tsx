import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';

interface AboutData {
  title_en: string;
  title_am: string;
  content_en: string;
  content_am: string;
  mission_en: string;
  mission_am: string;
  vision_en: string;
  vision_am: string;
  history_en: string;
  history_am: string;
  imageUrl: string | null;
}

const About: React.FC = () => {
  const { language } = useLanguage();
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      const response = await api.get('/about');
      setAbout(response.data);
    } catch (error) {
      console.error('Error fetching about:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        {/* <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <i className="fa-solid fa-arrow-left mr-2"></i>
            Back to Home
          </Link>
        </div> */}

        {/* Hero Section */}
        <div className="relative h-96 rounded-3xl overflow-hidden mb-16">
          <img 
            src={about?.imageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600'}
            alt="About"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-transparent flex items-center">
            <div className="p-12">
              <h1 className="text-5xl font-bold text-white mb-4">
                {language === 'am' ? about?.title_am : about?.title_en}
              </h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-sm p-12 mb-12">
          <p className="text-xl text-gray-700 leading-relaxed">
            {language === 'am' ? about?.content_am : about?.content_en}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-blue-50 rounded-3xl p-10">
            <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6">
              <i className="fa-solid fa-bullseye text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              {language === 'am' ? about?.mission_am : about?.mission_en}
            </p>
          </div>

          <div className="bg-purple-50 rounded-3xl p-10">
            <div className="w-16 h-16 bg-purple-600 text-white rounded-2xl flex items-center justify-center mb-6">
              <i className="fa-solid fa-eye text-2xl"></i>
            </div>
            <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              {language === 'am' ? about?.vision_am : about?.vision_en}
            </p>
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-3xl shadow-sm p-12">
          <h2 className="text-3xl font-bold mb-6">Our History</h2>
          <p className="text-gray-700 leading-relaxed">
            {language === 'am' ? about?.history_am : about?.history_en}
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;