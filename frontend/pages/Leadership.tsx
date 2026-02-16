import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';

interface Leader {
  id: number;
  name_en: string;
  name_am: string;
  position_en: string;
  position_am: string;
  bio_en: string;
  bio_am: string;
  imageUrl: string | null;
  email: string;
  phone: string;
}

const Leadership: React.FC = () => {
  const { language } = useLanguage();
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaders();
  }, []);

  const fetchLeaders = async () => {
    try {
      const response = await api.get('/leadership');
      setLeaders(response.data);
    } catch (error) {
      console.error('Error fetching leaders:', error);
    } finally {
      setLoading(false);
    }
  };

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

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {language === 'am' ? 'የአመራር ቡድን' : 'Leadership Team'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'am' 
              ? 'የእኛ አመራር ቡድን ለላቀ የትራንስፖርት አገልግሎት የተቋቋመ'
              : 'Meet our dedicated leadership team committed to excellence in transportation'}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-20">Loading...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {leaders.map((leader) => (
              <div key={leader.id} className="bg-white rounded-3xl shadow-sm overflow-hidden hover:shadow-xl transition-all group">
                <div className="h-80 overflow-hidden">
                  <img 
                    src={leader.imageUrl || 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800'}
                    alt={leader.name_en}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {language === 'am' ? leader.name_am : leader.name_en}
                  </h3>
                  <p className="text-blue-600 font-semibold mb-4">
                    {language === 'am' ? leader.position_am : leader.position_en}
                  </p>
                  <p className="text-gray-600 mb-6 line-clamp-3">
                    {language === 'am' ? leader.bio_am : leader.bio_en}
                  </p>
                  <div className="flex space-x-4">
                    {leader.email && (
                      <a href={`mailto:${leader.email}`} className="text-gray-400 hover:text-blue-600">
                        <i className="fa-solid fa-envelope text-xl"></i>
                      </a>
                    )}
                    {leader.phone && (
                      <a href={`tel:${leader.phone}`} className="text-gray-400 hover:text-blue-600">
                        <i className="fa-solid fa-phone text-xl"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leadership;