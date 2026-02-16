
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { Announcement } from '../types';
import api from '../services/api';

const Announcements: React.FC = () => {
  const { language, t } = useLanguage();
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnn = async () => {
      try {
        setLoading(true);
        const res = await api.get('/announcements').catch(() => ({ data: [] }));
        setAnnouncements(res.data);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchAnn();
  }, []);

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high': return { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'fa-triangle-exclamation', badge: 'bg-red-600' };
      case 'medium': return { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', icon: 'fa-circle-info', badge: 'bg-yellow-500' };
      default: return { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'fa-bullhorn', badge: 'bg-blue-600' };
    }
  };

  return (
    <div className="bg-white min-h-screen py-20 mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Helper */}
        {/* <div className="mb-12">
          <Link to="/" className="inline-flex items-center text-blue-600 font-black hover:text-blue-800 transition-colors group">
            <i className="fa-solid fa-arrow-left-long mr-3 transform group-hover:-translate-x-1 transition-transform"></i>
            {language === 'am' ? 'ወደ መነሻ ተመለስ' : 'Back to Home'}
          </Link>
        </div> */}

        <div className="text-center mb-20">
          <h1 className="text-5xl font-black text-gray-900 mb-6">{t('nav.announcements')}</h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">
            Important road safety notices and operational broadcasts for the region.
          </p>
        </div>

        {loading ? (
          <div className="space-y-6">
             {[1, 2, 3].map(i => <div key={i} className="animate-pulse bg-gray-50 h-40 rounded-[2.5rem]"></div>)}
          </div>
        ) : announcements.length > 0 ? (
          <div className="space-y-8">
            {announcements.map(item => {
              const styles = getPriorityStyles(item.priority);
              return (
                <div key={item.id} className={`p-10 rounded-[2.5rem] border ${styles.border} ${styles.bg} flex flex-col md:flex-row gap-8 transition-all hover:shadow-xl shadow-sm relative overflow-hidden group`}>
                  <div className={`w-16 h-16 ${styles.badge} text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg transform group-hover:scale-110 transition-transform`}>
                    <i className={`fa-solid ${styles.icon} text-3xl`}></i>
                  </div>
                  <div className="flex-grow text-left">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                      <h2 className={`text-2xl font-black ${styles.text} leading-tight`}>{language === 'am' ? item.title_am : item.title_en}</h2>
                      <span className="text-[10px] font-black text-gray-400 bg-white/80 px-4 py-1.5 rounded-full border border-gray-100 uppercase tracking-widest">
                        Issued: {item.createdAt}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed font-medium text-lg mb-6">
                      {language === 'am' ? item.message_am : item.message_en}
                    </p>
                    <div className="flex items-center space-x-2">
                       <span className={`text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-lg text-white ${styles.badge}`}>
                         Priority: {item.priority}
                       </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-32 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-100">
             <i className="fa-solid fa-satellite-dish text-gray-200 text-6xl mb-6"></i>
             <p className="text-gray-300 font-black italic text-xl uppercase tracking-widest">No active regional broadcasts found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
