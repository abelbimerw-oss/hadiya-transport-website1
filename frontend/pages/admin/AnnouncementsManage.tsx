
import React, { useState, useEffect } from 'react';
import { Announcement } from '../../types';
import api from '../../services/api';

const AnnouncementsManage: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentAnn, setCurrentAnn] = useState<Partial<Announcement>>({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => { fetchAnnouncements(); }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const res = await api.get('/announcements').catch(() => ({ data: [] }));
      setAnnouncements(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    const payload = {
      title_en: currentAnn.title_en,
      title_am: currentAnn.title_am || '',
      message_en: currentAnn.message_en,
      message_am: currentAnn.message_am || '',
      priority: currentAnn.priority || 'medium'
    };

    if (isEditing) {
      const response = await api.put(`/announcements/${currentAnn.id}`, payload);
      setAnnouncements(announcements.map(a => a.id === currentAnn.id ? response.data : a));
    } else {
      const response = await api.post('/announcements', payload);
      setAnnouncements([response.data, ...announcements]);
    }
    setShowModal(false);
  } catch (err: any) { 
    console.error('Save error:', err);
    alert('API Failure: ' + (err.response?.data?.message || 'Unknown error')); 
  }
};

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete alert?')) return;
    try {
      await api.delete(`/announcements/${id}`);
      setAnnouncements(announcements.filter(a => a.id !== id));
    } catch (err) { alert('Delete failed.'); }
  };

  const openModal = (ann?: Announcement) => {
    setCurrentAnn(ann ? { ...ann } : { priority: 'low' });
    setIsEditing(!!ann);
    setShowModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Regional Alerts</h1>
        <button onClick={() => openModal()} className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-2xl font-black shadow-xl transition-all">
          <i className="fa-solid fa-bullhorn mr-3"></i>Post New Alert
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center text-red-600 font-black"><i className="fa-solid fa-satellite-dish fa-spin text-4xl mb-4"></i></div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-widest px-8">
                <th className="px-8 py-5">Severity</th>
                <th className="px-8 py-5">Announcement (Localized)</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {announcements.map(a => (
                <tr key={a.id} className="hover:bg-gray-50 transition-all">
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase ${
                      a.priority === 'high' ? 'bg-red-100 text-red-600' : a.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {a.priority}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="font-bold text-gray-900">{a.title_en}</div>
                    <div className="text-sm text-red-500 font-bold">{a.title_am}</div>
                  </td>
                  <td className="px-8 py-6 text-right space-x-2">
                    <button onClick={() => openModal(a)} className="p-3 text-blue-500 hover:bg-blue-50 rounded-xl"><i className="fa-solid fa-pen"></i></button>
                    <button onClick={() => handleDelete(a.id)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl"><i className="fa-solid fa-trash"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/80 backdrop-blur-xl z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in">
            <div className="p-10 border-b flex justify-between items-center bg-gray-50/50 rounded-t-[3rem]">
              <h3 className="text-3xl font-black">Bilingual Alert Broadcast</h3>
            </div>
            <form onSubmit={handleSave} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
               <div className="space-y-6">
                  <h4 className="text-xs font-black text-blue-600 uppercase">English Broadcast</h4>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Title (EN)</label>
                    <input type="text" required value={currentAnn.title_en || ''} onChange={(e) => setCurrentAnn({...currentAnn, title_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Message (EN)</label>
                    <textarea rows={4} required value={currentAnn.message_en || ''} onChange={(e) => setCurrentAnn({...currentAnn, message_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none"></textarea>
                  </div>
               </div>
               <div className="space-y-6">
                  <h4 className="text-xs font-black text-red-600 uppercase">የአማርኛ መልዕክት</h4>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">ርዕስ (AM)</label>
                    <input type="text" required value={currentAnn.title_am || ''} onChange={(e) => setCurrentAnn({...currentAnn, title_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">መልዕክት (AM)</label>
                    <textarea rows={4} required value={currentAnn.message_am || ''} onChange={(e) => setCurrentAnn({...currentAnn, message_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none font-medium"></textarea>
                  </div>
               </div>
               <div className="md:col-span-2 border-t pt-10 space-y-8">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-4 uppercase text-center">Broadcast Severity</label>
                    <div className="flex justify-center gap-4">
                      {['low', 'medium', 'high'].map(p => (
                        <button key={p} type="button" onClick={() => setCurrentAnn({...currentAnn, priority: p as any})}
                          className={`px-8 py-3 rounded-xl font-black uppercase text-xs border-2 transition-all ${
                            currentAnn.priority === p 
                            ? (p === 'high' ? 'bg-red-600 text-white border-red-600 shadow-lg' : p === 'medium' ? 'bg-yellow-500 text-white border-yellow-500 shadow-lg' : 'bg-blue-600 text-white border-blue-600 shadow-lg')
                            : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'
                          }`}>
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-grow py-5 font-black text-gray-400 hover:bg-gray-100 rounded-3xl transition-all">Discard</button>
                    <button type="submit" className="flex-grow py-5 bg-red-600 text-white rounded-3xl font-black shadow-xl shadow-red-200 hover:bg-red-700 transition-all">Broadcast Alert</button>
                  </div>
               </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnouncementsManage;
