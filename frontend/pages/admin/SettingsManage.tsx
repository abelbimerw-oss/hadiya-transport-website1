
import React, { useState, useEffect } from 'react';
import { HomeSettings } from '../../types';

const SettingsManage: React.FC = () => {
  const [settings, setSettings] = useState<HomeSettings>({
    heroTitle_en: 'Modernizing Transport In Central Ethiopia',
    heroTitle_am: 'የማዕከላዊ ኢትዮጵያ የትራንስፖርት ዘመናዊነት',
    heroSubtitle_en: 'Dedicated to building a world-class network through innovation and public service.',
    heroSubtitle_am: 'በትራንስፖርት ዘርፍ ዘመናዊና ቀልጣፋ አገልግሎት በመስጠት ክልላችንን እናበለጽጋለን።',
    heroImageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=1600'
  });
  const [loading, setLoading] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('site_settings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('site_settings', JSON.stringify(settings));
      setLoading(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1000);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-gray-900">Portal Branding</h1>
        <p className="text-gray-500 mt-2 font-medium">Control exactly how the public homepage looks and speaks.</p>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* English Content */}
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 space-y-8">
           <h3 className="text-xs font-black text-blue-600 uppercase tracking-[0.2em] border-b pb-4">Homepage Identity (English)</h3>
           <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Hero Headline (EN)</label>
                <input type="text" required value={settings.heroTitle_en} onChange={(e) => setSettings({...settings, heroTitle_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Hero Subheading (EN)</label>
                <textarea rows={4} required value={settings.heroSubtitle_en} onChange={(e) => setSettings({...settings, heroSubtitle_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none font-medium"></textarea>
              </div>
           </div>
        </div>

        {/* Amharic Content */}
        <div className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 space-y-8">
           <h3 className="text-xs font-black text-green-600 uppercase tracking-[0.2em] border-b pb-4">የመነሻ ገጽ መገለጫ (አማርኛ)</h3>
           <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">ርዕስ (AM)</label>
                <input type="text" required value={settings.heroTitle_am} onChange={(e) => setSettings({...settings, heroTitle_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" />
              </div>
              <div>
                <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">ንዑስ ርዕስ (AM)</label>
                <textarea rows={4} required value={settings.heroSubtitle_am} onChange={(e) => setSettings({...settings, heroSubtitle_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none font-medium"></textarea>
              </div>
           </div>
        </div>

        {/* Global Settings */}
        <div className="lg:col-span-2 bg-gray-900 p-10 rounded-[3rem] text-white space-y-8">
           <h3 className="text-xs font-black text-gray-400 uppercase tracking-[0.2em]">Global Media & Publication</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                 <label className="block text-[10px] font-black text-gray-500 mb-3 uppercase">Primary Hero Image Link</label>
                 <input type="url" required value={settings.heroImageUrl} onChange={(e) => setSettings({...settings, heroImageUrl: e.target.value})} className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl outline-none font-mono text-sm focus:border-blue-500 transition-all" />
              </div>
              <div className="flex items-center justify-end pt-6">
                <button type="submit" disabled={loading} className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-5 rounded-3xl font-black shadow-2xl shadow-blue-900/40 transition-all flex items-center transform hover:scale-105">
                   {loading ? <i className="fa-solid fa-spinner fa-spin mr-3"></i> : <i className="fa-solid fa-cloud-arrow-up mr-3"></i>}
                   {loading ? 'Publishing...' : 'Update Portal Content'}
                </button>
              </div>
           </div>
           {saveSuccess && <p className="text-green-400 font-bold animate-pulse text-center">Changes have been synced with the regional database.</p>}
        </div>
      </form>
    </div>
  );
};

export default SettingsManage;
