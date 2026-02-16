import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

interface NewsItem {
  id: number;
  title_en: string;
  title_am: string;
  content_en: string;
  content_am: string;
  imageUrl: string | null;
  imagePath?: string | null;
  created_at: string;
  author_name: string;
}

const News: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await api.get('/news');
      console.log('News data:', response.data);
      setNews(response.data);
    } catch (err: any) {
      console.error('Error fetching news:', err);
      setError('Failed to load news');
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (imageUrl: string | null, imagePath?: string | null) => {
    // If we have a full URL from the backend, use it
    if (imageUrl) {
      return imageUrl;
    }
    
    // If we have an image path, construct the URL
    if (imagePath) {
      // Make sure the path starts with /
      const cleanPath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
      return `http://localhost:5000${cleanPath}`;
    }
    
    // Default fallback image
    return 'https://images.unsplash.com/photo-1585829365234-781f71492640?auto=format&fit=crop&q=80&w=800';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
            <p className="mt-4 text-gray-600">Loading news...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen py-16 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <p className="text-red-600">Error: {error}</p>
            <button 
              onClick={fetchNews} 
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-16 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
        </div> */}

        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Latest News</h1>
          <p className="text-xl text-gray-600">Stay updated with our latest announcements and updates</p>
        </div>

        {news.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500">No news articles found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map(item => {
              const imageUrl = getImageUrl(item.imageUrl, item.imagePath);
              console.log(`Rendering item ${item.id} with image:`, imageUrl);
              
              return (
                <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 overflow-hidden bg-gray-200">
                    <img
                      src={imageUrl}
                      alt={item.title_en}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        console.log(`Image failed to load for item ${item.id}:`, imageUrl);
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1585829365234-781f71492640?auto=format&fit=crop&q=80&w=800';
                      }}
                      onLoad={() => console.log(`Image loaded successfully for item ${item.id}`)}
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-gray-500 mb-2">
                      {formatDate(item.created_at)}
                    </p>
                    <h2 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2">
                      {item.title_en}
                    </h2>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {item.content_en}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-500">
                        By {item.author_name}
                    </p>
                      <Link 
                        to={`/news/${item.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default News;