
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { ServiceItem } from '../types';
import api from '../services/api';

const Services: React.FC = () => {
  const { language, t } = useLanguage();
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        setLoading(true);
        const response = await api.get('/services').catch(() => ({ data: [] }));
        setServices(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  return (
    <div className="bg-white min-h-screen py-20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Helper */}
        {/* <div className="mb-12">
          <Link to="/" className="inline-flex items-center text-blue-600 font-black hover:text-blue-800 transition-colors group">
            <i className="fa-solid fa-arrow-left-long mr-3 transform group-hover:-translate-x-1 transition-transform"></i>
            {language === 'am' ? 'ወደ መነሻ ተመለስ' : 'Back to Home'}
          </Link>
        </div> */}

        <div className="max-w-3xl mb-20">
          <h1 className="text-5xl font-black text-gray-900 mb-8 leading-tight">{t('nav.services')}</h1>
          <p className="text-xl text-gray-500 font-medium leading-relaxed">
            Standardized and accessible transportation services designed for the prosperity and safety of Central Ethiopia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {loading ? (
             [1, 2, 3, 4, 5, 6].map(i => <div key={i} className="animate-pulse bg-gray-50 h-80 rounded-[2.5rem]"></div>)
          ) : services.length > 0 ? (
            services.map(service => (
              <div key={service.id} className="group relative">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.25rem] flex items-center justify-center mb-8 shadow-2xl shadow-blue-200 transform group-hover:-translate-y-2 transition-all duration-500">
                  <i className={`fa-solid ${service.icon} text-3xl`}></i>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-4 group-hover:text-blue-600 transition-colors leading-tight">
                  {language === 'am' ? service.name_am : service.name_en}
                </h3>
                <p className="text-gray-500 leading-relaxed font-medium text-lg mb-8">
                  {language === 'am' ? service.description_am : service.description_en}
                </p>
                <div className="h-1.5 w-12 bg-gray-100 group-hover:w-24 group-hover:bg-blue-600 transition-all duration-500 rounded-full"></div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
               <i className="fa-solid fa-screwdriver-wrench text-gray-200 text-6xl mb-6"></i>
               <p className="text-gray-300 font-black italic text-xl uppercase tracking-widest">Bureau catalog pending initialization.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;
