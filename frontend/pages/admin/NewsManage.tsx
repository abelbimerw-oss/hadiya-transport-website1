import React, { useState, useEffect, useRef } from 'react';
import { NewsItem } from '../../types';
import api from '../../services/api';

const NewsManage: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentNews, setCurrentNews] = useState<Partial<NewsItem>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { 
    fetchNews(); 
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await api.get('/news');
      console.log('Fetched news:', response.data);
      setNews(response.data);
    } catch (err: any) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.message || 'Failed to load news');
    } finally { 
      setLoading(false); 
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      
      // Create preview URL
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentNews.title_en || !currentNews.content_en || !currentNews.title_am || !currentNews.content_am) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      setUploading(true);
      setError('');
      
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('title_en', currentNews.title_en);
      formData.append('title_am', currentNews.title_am || '');
      formData.append('content_en', currentNews.content_en);
      formData.append('content_am', currentNews.content_am || '');
      
      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      let response;
      if (isEditing) {
        // Update existing news
        response = await api.put(`/news/${currentNews.id}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setNews(news.map(n => n.id === currentNews.id ? response.data : n));
      } else {
        // Create new news
        response = await api.post('/news', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        setNews([response.data, ...news]);
      }
      
      setShowModal(false);
      setCurrentNews({});
      setSelectedFile(null);
      setPreviewUrl(null);
      
    } catch (err: any) {
      console.error('Save error:', err);
      alert(err.response?.data?.message || 'Operation failed. Check console for details.');
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await api.delete(`/news/${id}`);
      setNews(news.filter(n => n.id !== id));
    } catch (err: any) {
      console.error('Delete error:', err);
      alert(err.response?.data?.message || 'Delete failed.');
    }
  };

  const openModal = (newsItem?: NewsItem) => {
    if (newsItem) {
      setCurrentNews({ ...newsItem });
      if (newsItem.imageUrl) {
        setPreviewUrl(newsItem.imageUrl);
      }
    } else {
      setCurrentNews({ 
        title_en: '', 
        title_am: '', 
        content_en: '', 
        content_am: '', 
      });
      setPreviewUrl(null);
    }
    setSelectedFile(null);
    setIsEditing(!!newsItem);
    setShowModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Editorial Hub</h1>
          <p className="text-gray-500 mt-2">Manage bilingual news content with images</p>
        </div>
        <button 
          onClick={() => openModal()} 
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center"
        >
          <i className="fa-solid fa-plus mr-3"></i>Compose News
        </button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-lg">
          {error}
        </div>
      )}

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center">
            <i className="fa-solid fa-spinner fa-spin text-4xl text-blue-600 mb-4"></i>
            <p className="text-gray-500">Loading articles...</p>
          </div>
        ) : news.length === 0 ? (
          <div className="p-20 text-center text-gray-400">
            <i className="fa-solid fa-newspaper text-6xl mb-4 opacity-30"></i>
            <p className="text-lg font-bold">No news articles yet</p>
            <p className="text-sm">Click "Compose News" to create your first article</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-widest">
                  <th className="px-8 py-5">Article (English / Amharic)</th>
                  <th className="px-8 py-5">Image</th>
                  <th className="px-8 py-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {news.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-all">
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <div className="font-bold text-gray-900">{item.title_en}</div>
                        <div className="text-sm text-blue-600 font-bold">{item.title_am}</div>
                        <div className="text-xs text-gray-400 mt-2">
                          {new Date(item.created_at).toLocaleDateString()} • By {item.author_name}
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      {item.imageUrl ? (
                        <img 
                          src={item.imageUrl} 
                          alt={item.title_en}
                          className="w-20 h-20 rounded-xl object-cover border border-gray-200"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = 'https://via.placeholder.com/80?text=Image';
                          }}
                        />
                      ) : (
                        <div className="w-20 h-20 rounded-xl bg-gray-100 flex items-center justify-center">
                          <i className="fa-solid fa-image text-gray-400 text-2xl"></i>
                        </div>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right space-x-2">
                      <button 
                        onClick={() => openModal(item)} 
                        className="p-3 text-blue-500 hover:bg-blue-50 rounded-xl transition-all"
                        title="Edit"
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)} 
                        className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"
                        title="Delete"
                      >
                        <i className="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal for creating/editing news */}
      {showModal && (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in">
            <div className="p-8 border-b sticky top-0 bg-white z-10 flex justify-between items-center">
              <h3 className="text-2xl font-black">
                {isEditing ? 'Edit Article' : 'Create New Article'}
              </h3>
              <button 
                onClick={() => {
                  setShowModal(false);
                  setCurrentNews({});
                  setSelectedFile(null);
                  setPreviewUrl(null);
                }} 
                className="w-10 h-10 rounded-full hover:bg-gray-100 transition-all text-gray-400 hover:text-red-500"
              >
                <i className="fa-solid fa-xmark text-2xl"></i>
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* English Fields */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                  <h4 className="font-black text-blue-600 uppercase tracking-widest text-xs">English Version</h4>
                </div>
                
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">
                    Headline <span className="text-red-400">*</span>
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={currentNews.title_en || ''} 
                    onChange={(e) => setCurrentNews({...currentNews, title_en: e.target.value})} 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    placeholder="Enter English headline..."
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">
                    Content <span className="text-red-400">*</span>
                  </label>
                  <textarea 
                    rows={6} 
                    required 
                    value={currentNews.content_en || ''} 
                    onChange={(e) => setCurrentNews({...currentNews, content_en: e.target.value})} 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
                    placeholder="Write the English content..."
                  />
                </div>
              </div>

              {/* Amharic Fields */}
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                  <h4 className="font-black text-green-600 uppercase tracking-widest text-xs">የአማርኛ ሥሪት</h4>
                </div>
                
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">
                    ርዕስ <span className="text-red-400">*</span>
                  </label>
                  <input 
                    type="text" 
                    required 
                    value={currentNews.title_am || ''} 
                    onChange={(e) => setCurrentNews({...currentNews, title_am: e.target.value})} 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                    placeholder="ርዕስ ያስገቡ..."
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">
                    ዝርዝር መረጃ <span className="text-red-400">*</span>
                  </label>
                  <textarea 
                    rows={6} 
                    required 
                    value={currentNews.content_am || ''} 
                    onChange={(e) => setCurrentNews({...currentNews, content_am: e.target.value})} 
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none font-medium"
                    placeholder="ይዘት ያስገቡ..."
                  />
                </div>
              </div>

              {/* Image Upload - Full Width */}
              <div className="md:col-span-2 space-y-6 border-t pt-8">
                <div>
                  <label className="block text-xs font-black text-gray-400 mb-2 uppercase tracking-wider">
                    Featured Image
                  </label>
                  
                  <div className="flex items-start space-x-6">
                    {/* Image Preview */}
                    {(previewUrl || currentNews.imageUrl) && (
                      <div className="relative">
                        <img 
                          src={previewUrl || currentNews.imageUrl || ''} 
                          alt="Preview" 
                          className="w-32 h-32 rounded-xl object-cover border-2 border-gray-200"
                        />
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 shadow-lg"
                        >
                          <i className="fa-solid fa-times text-sm"></i>
                        </button>
                      </div>
                    )}

                    {/* Upload Button */}
                    <div className="flex-grow">
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        accept="image/jpeg,image/png,image/gif,image/webp"
                        className="hidden"
                      />
                      
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-6 py-4 bg-gray-50 border-2 border-dashed border-gray-200 rounded-2xl hover:border-blue-400 hover:bg-blue-50 transition-all w-full flex items-center justify-center space-x-3"
                      >
                        <i className="fa-solid fa-cloud-upload-alt text-2xl text-gray-400"></i>
                        <div className="text-left">
                          <p className="font-bold text-gray-700">Click to upload image</p>
                          <p className="text-xs text-gray-400">JPEG, PNG, GIF up to 5MB</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => {
                      setShowModal(false);
                      setCurrentNews({});
                      setSelectedFile(null);
                      setPreviewUrl(null);
                    }} 
                    className="flex-grow py-5 font-black text-gray-500 hover:bg-gray-100 rounded-2xl transition-all border border-gray-200"
                    disabled={uploading}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    disabled={uploading}
                    className={`flex-grow py-5 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all transform hover:-translate-y-0.5 flex items-center justify-center ${
                      uploading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    {uploading ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin mr-3"></i>
                        {isEditing ? 'Updating...' : 'Publishing...'}
                      </>
                    ) : (
                      isEditing ? 'Update Article' : 'Publish Article'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsManage;