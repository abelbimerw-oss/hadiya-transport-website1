import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

interface AboutData {
  id: number;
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

const AboutManage: React.FC = () => {
  const [about, setAbout] = useState<AboutData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchAbout();
  }, []);

  const fetchAbout = async () => {
    try {
      const response = await api.get('/about');
      setAbout(response.data);
      if (response.data.imageUrl) {
        setPreviewUrl(response.data.imageUrl);
      }
    } catch (error) {
      console.error('Error fetching about:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!about) return;

    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('title_en', about.title_en);
      formData.append('title_am', about.title_am);
      formData.append('content_en', about.content_en);
      formData.append('content_am', about.content_am);
      formData.append('mission_en', about.mission_en);
      formData.append('mission_am', about.mission_am);
      formData.append('vision_en', about.vision_en);
      formData.append('vision_am', about.vision_am);
      formData.append('history_en', about.history_en);
      formData.append('history_am', about.history_am);
      
      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      const response = await api.put('/about', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      setAbout(response.data);
      alert('About page updated successfully!');
    } catch (error) {
      console.error('Error updating about:', error);
      alert('Failed to update about page');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (field: keyof AboutData, value: string) => {
    if (about) {
      setAbout({ ...about, [field]: value });
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  if (!about) {
    return <div className="p-8 text-center">No about data found</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900">Manage About Page</h1>
        <p className="text-gray-500 mt-2">Update your organization information</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Hero Image */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-xl font-bold mb-6">Hero Image</h2>
          
          <div className="flex items-start space-x-6">
            {previewUrl && (
              <div className="relative">
                <img 
                  src={previewUrl} 
                  alt="Preview" 
                  className="w-48 h-48 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full hover:bg-red-600"
                >
                  ×
                </button>
              </div>
            )}
            
            <div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileSelect}
                accept="image/*"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition-colors"
              >
                {previewUrl ? 'Change Image' : 'Select Image'}
              </button>
              <p className="text-sm text-gray-400 mt-2">Recommended size: 1600x900px</p>
            </div>
          </div>
        </div>

        {/* Bilingual Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* English */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6 text-blue-600">English Version</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Title (EN)</label>
                <input
                  type="text"
                  value={about.title_en}
                  onChange={(e) => handleChange('title_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Content (EN)</label>
                <textarea
                  rows={6}
                  value={about.content_en}
                  onChange={(e) => handleChange('content_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Mission (EN)</label>
                <textarea
                  rows={4}
                  value={about.mission_en}
                  onChange={(e) => handleChange('mission_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Vision (EN)</label>
                <textarea
                  rows={4}
                  value={about.vision_en}
                  onChange={(e) => handleChange('vision_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">History (EN)</label>
                <textarea
                  rows={6}
                  value={about.history_en}
                  onChange={(e) => handleChange('history_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>
          </div>

          {/* Amharic */}
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6 text-green-600">አማርኛ ሥሪት</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">ርዕስ (AM)</label>
                <input
                  type="text"
                  value={about.title_am}
                  onChange={(e) => handleChange('title_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ይዘት (AM)</label>
                <textarea
                  rows={6}
                  value={about.content_am}
                  onChange={(e) => handleChange('content_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ተልዕኮ (AM)</label>
                <textarea
                  rows={4}
                  value={about.mission_am}
                  onChange={(e) => handleChange('mission_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ራዕይ (AM)</label>
                <textarea
                  rows={4}
                  value={about.vision_am}
                  onChange={(e) => handleChange('vision_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">ታሪክ (AM)</label>
                <textarea
                  rows={6}
                  value={about.history_am}
                  onChange={(e) => handleChange('history_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AboutManage;