import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { NewsItem, ServiceItem, HomeSettings } from '../types';
import api from '../services/api';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);
  const [about, setAbout] = useState<any>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [settings, setSettings] = useState<HomeSettings>({
    heroTitle_en: 'Modernizing Transport In Central Ethiopia',
    heroTitle_am: 'የማዕከላዊ ኢትዮጵያ የትራንስፖርት ዘመናዊነት',
    heroSubtitle_en: 'Dedicated to building a world-class network through innovation and public service.',
    heroSubtitle_am: 'በትራንስፖርት ዘርፍ ዘመናዊና ቀልጣፋ አገልግሎት በመስጠት ክልላችንን እናበለጽጋለን።',
    heroImageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600'
  });
  
  // Slider State - Mix of local and online images
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroSlides = [
    // Your local image - REPLACE with your actual filename
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=90&w=2000', // Online image 1
     '/images/Hossana-city-13.jpg',
     '/images/public.jpg'
    // 'https://images.unsplash.com/photo-1449130017114-c598d00c30a4?auto=format&fit=crop&q=90&w=2000'  // Online image 2
  ];

  const [loading, setLoading] = useState(true);

 useEffect(() => {
  const fetchData = async () => {
    try {
      setLoading(true);
      const savedSettings = localStorage.getItem('site_settings');
      if (savedSettings) {
        setSettings(JSON.parse(savedSettings));
      }

      const [servicesRes, newsRes, aboutRes] = await Promise.all([
        api.get('/services').catch(() => ({ data: [] })),
        api.get('/news').catch(() => ({ data: [] })),
        api.get('/about').catch(() => ({ data: null }))
      ]);

      setServices(servicesRes.data.length ? servicesRes.data : []);
      setNews(newsRes.data.length ? newsRes.data : []);
      setAbout(aboutRes.data);
    } catch (err) {
      console.error('Error fetching home data', err);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);

  // Auto-slide logic
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(slideInterval);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div className="flex flex-col">
      {/* Hero Slider Section */}
      <section className="relative h-screen max-h-[800px] min-h-[600px] overflow-hidden pt-20">
        {/* Background Images */}
        <div className="absolute inset-0 z-0">
          {heroSlides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img 
                src={slide} 
                className="w-full h-full object-cover" 
                alt={`Slide ${index + 1}`}
                loading="eager"
              />
            </div>
          ))}
          
          {/* Subtle gradient overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
        </div>

        {/* Content Layer */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-3xl">
              <h1 className="text-4xl md:text-7xl font-black mb-6 leading-[1.1] text-white drop-shadow-2xl">
                {language === 'am' ? settings.heroTitle_am : settings.heroTitle_en}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl font-semibold drop-shadow-lg">
                {language === 'am' ? settings.heroSubtitle_am : settings.heroSubtitle_en}
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-5">
                <Link to="/services" className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-2xl font-black shadow-2xl transition-all transform hover:scale-105 active:scale-95">
                  {t('hero.cta.services')}
                </Link>
                <Link to="/about" className="bg-white/20 hover:bg-white/30 text-white border border-white/40 px-12 py-5 rounded-2xl font-black backdrop-blur-md transition-all transform hover:scale-105 active:scale-95">
                  {t('hero.cta.about')}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Slider Controls - Dots */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center space-x-4">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-3 rounded-full transition-all duration-500 ${
                index === currentSlide ? 'w-12 bg-white' : 'w-3 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Side Arrows */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/50 text-white transition-all backdrop-blur-sm border border-white/30 shadow-xl"
          aria-label="Previous Slide"
        >
          <i className="fa-solid fa-chevron-left text-xl"></i>
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-12 h-12 md:w-14 md:h-14 flex items-center justify-center rounded-full bg-black/30 hover:bg-black/50 text-white transition-all backdrop-blur-sm border border-white/30 shadow-xl"
          aria-label="Next Slide"
        >
          <i className="fa-solid fa-chevron-right text-xl"></i>
        </button>
      </section>

      {/* Rest of your component remains the same */}
      {/* Stats Section */}
      <section className="py-12 bg-white border-b relative z-30 -mt-20 mx-4 md:mx-auto max-w-7xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] grid grid-cols-2 md:grid-cols-4 gap-8 text-center px-10">
        <div><p className="text-5xl font-black text-blue-600 mb-2">120+</p><p className="text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">{t('stats.projects')}</p></div>
        <div><p className="text-5xl font-black text-blue-600 mb-2">2.5M</p><p className="text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">{t('stats.served')}</p></div>
        <div><p className="text-5xl font-black text-blue-600 mb-2">15</p><p className="text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">{t('stats.zones')}</p></div>
        <div><p className="text-5xl font-black text-blue-600 mb-2">24/7</p><p className="text-gray-400 uppercase text-[10px] font-black tracking-[0.2em]">{t('stats.monitoring')}</p></div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-6">{t('home.core_services')}</h2>
          <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full mb-16"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="bg-white h-80 rounded-[2.5rem] animate-pulse"></div>)
            ) : services.length > 0 ? (
              services.slice(0, 6).map(s => (
                <div key={s.id} className="bg-white p-12 rounded-[2.5rem] border border-gray-100 shadow-sm text-left hover:shadow-2xl transition-all group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50/50 rounded-full -mr-16 -mt-16 group-hover:bg-blue-600/10 transition-all"></div>
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-3xl mb-10 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    <i className={`fa-solid ${s.icon}`}></i>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900 leading-tight">{language === 'am' ? s.name_am : s.name_en}</h3>
                  <p className="text-gray-500 font-medium leading-relaxed line-clamp-3">
                    {language === 'am' ? s.description_am : s.description_en}
                  </p>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-gray-400 font-bold italic text-xl">Bureau records loading...</div>
            )}
          </div>
        </div>
      </section>

      {/* About Section - Preview */}
<section className="py-32 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-black text-gray-900 mb-6">
        {language === 'am' ? 'ስለ እኛ' : 'About Us'}
      </h2>
      <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full mb-8"></div>
    </div>

    {loading ? (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="bg-gray-100 h-96 rounded-[2.5rem] animate-pulse"></div>
        <div className="space-y-6">
          <div className="bg-gray-100 h-16 rounded-2xl animate-pulse"></div>
          <div className="bg-gray-100 h-32 rounded-2xl animate-pulse"></div>
          <div className="bg-gray-100 h-32 rounded-2xl animate-pulse"></div>
        </div>
      </div>
    ) : about ? (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <div className="relative h-[500px] rounded-[3rem] overflow-hidden group">
          <img 
            src={about.imageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600'}
            alt="About"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8">
            <span className="bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-bold">
              {language === 'am' ? 'ስለ እኛ' : 'About Us'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-8">
          <h3 className="text-3xl font-bold text-gray-900 leading-tight">
            {language === 'am' ? about.title_am : about.title_en}
          </h3>
          
          <p className="text-lg text-gray-600 leading-relaxed line-clamp-4">
            {language === 'am' ? about.content_am : about.content_en}
          </p>

          {/* Mission & Vision Preview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <div className="bg-blue-50 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center mb-4">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <h4 className="font-bold mb-2">Mission</h4>
              <p className="text-gray-600 text-sm line-clamp-3">
                {language === 'am' ? about.mission_am : about.mission_en}
              </p>
            </div>
            <div className="bg-purple-50 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-purple-600 text-white rounded-xl flex items-center justify-center mb-4">
                <i className="fa-solid fa-eye"></i>
              </div>
              <h4 className="font-bold mb-2">Vision</h4>
              <p className="text-gray-600 text-sm line-clamp-3">
                {language === 'am' ? about.vision_am : about.vision_en}
              </p>
            </div>
          </div>

          {/* Read More Button */}
          <div className="pt-4">
            <Link 
              to="/about" 
              className="inline-flex items-center text-blue-600 font-bold hover:text-blue-800 group"
            >
              {language === 'am' ? 'ተጨማሪ ያንብቡ' : 'Read More About Us'}
              <i className="fa-solid fa-arrow-right ml-3 group-hover:translate-x-2 transition-transform"></i>
            </Link>
          </div>
        </div>
      </div>
    ) : (
      <div className="text-center py-20 text-gray-400">
        <i className="fa-solid fa-building text-6xl mb-6 opacity-30"></i>
        <p className="text-xl font-bold">About information coming soon...</p>
      </div>
    )}
  </div>
</section>

      {/* Latest News Preview */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-black text-gray-900 mb-16">{t('home.latest_news')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {loading ? (
              [1, 2, 3].map(i => <div key={i} className="bg-gray-100 h-[500px] rounded-[3rem] animate-pulse"></div>)
            ) : news.length > 0 ? (
              news.slice(0, 3).map(n => (
                <div key={n.id} className="bg-white rounded-[3rem] overflow-hidden border border-gray-100 text-left hover:shadow-3xl transition-all group">
                  <div className="h-64 bg-gray-200 overflow-hidden relative">
                    <img src={n.imageUrl || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-6 left-6">
                      <span className="bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl shadow-lg">Press Release</span>
                    </div>
                  </div>
                  <div className="p-10">
                    <p className="text-xs font-black text-gray-400 mb-4 flex items-center">
                      <i className="fa-solid fa-calendar-day mr-2 text-blue-500"></i>
                      {new Date(n.created_at).toLocaleDateString()}
                    </p>
                    <h3 className="text-2xl font-bold mb-5 line-clamp-2 text-gray-900 group-hover:text-blue-600 transition-colors">{language === 'am' ? n.title_am : n.title_en}</h3>
                    <p className="text-gray-500 font-medium text-base line-clamp-3 mb-8 leading-relaxed">{language === 'am' ? n.content_am : n.content_en}</p>
                    <Link to="/news" className="flex items-center text-blue-600 font-black text-sm uppercase tracking-widest hover:translate-x-2 transition-transform">
                      Continue Reading
                      <i className="fa-solid fa-arrow-right-long ml-3"></i>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-20 text-gray-300 font-bold italic text-xl">Awaiting official updates...</div>
            )}
          </div>
        </div>
      </section>
    
    </div>
  );
};

export default Home;