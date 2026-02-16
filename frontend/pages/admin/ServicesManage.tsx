
import React, { useState, useEffect } from 'react';
import { ServiceItem } from '../../types';
import api from '../../services/api';

const ServicesManage: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<ServiceItem>>({});
  const [isEditing, setIsEditing] = useState(false);

  const icons = ['fa-id-card', 'fa-car-side', 'fa-route', 'fa-bus-simple', 'fa-shield-halved', 'fa-truck-front'];

  useEffect(() => { fetchServices(); }, []);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const res = await api.get('/services').catch(() => ({ data: [] }));
      setServices(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSave = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    // Create FormData for potential image upload
    const formData = new FormData();
    formData.append('name_en', currentService.name_en || '');
    formData.append('name_am', currentService.name_am || '');
    formData.append('description_en', currentService.description_en || '');
    formData.append('description_am', currentService.description_am || '');
    formData.append('icon', currentService.icon || 'fa-id-card');
    
    // Add price and duration if they exist in your model
    if (currentService.price) {
      formData.append('price', currentService.price.toString());
    }
    if (currentService.duration) {
      formData.append('duration', currentService.duration);
    }

    if (isEditing) {
      const response = await api.put(`/services/${currentService.id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setServices(services.map(s => s.id === currentService.id ? response.data : s));
    } else {
      const response = await api.post('/services', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setServices([...services, response.data]);
    }
    setShowModal(false);
  } catch (err) { 
    console.error('Save error:', err);
    alert('API Error: ' + (err.response?.data?.message || 'Unknown error')); 
  }
};

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete service?')) return;
    try {
      await api.delete(`/services/${id}`);
      setServices(services.filter(s => s.id !== id));
    } catch (err) { alert('Delete failed.'); }
  };

  const openModal = (s?: ServiceItem) => {
    setCurrentService(s ? { ...s } : { icon: 'fa-id-card' });
    setIsEditing(!!s);
    setShowModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Public Solutions</h1>
        <button onClick={() => openModal()} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-2xl font-black shadow-xl transition-all">
          <i className="fa-solid fa-plus mr-3"></i>Register Solution
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full py-40 text-center text-blue-600 animate-pulse font-black text-xl">Syncing Regional Records...</div>
        ) : services.map(s => (
          <div key={s.id} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 flex flex-col hover:shadow-2xl transition-all group relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 flex space-x-2">
              <button onClick={() => openModal(s)} className="p-3 bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition-all"><i className="fa-solid fa-pencil"></i></button>
              <button onClick={() => handleDelete(s.id)} className="p-3 bg-red-50 text-red-400 rounded-xl hover:bg-red-500 hover:text-white transition-all"><i className="fa-solid fa-trash"></i></button>
            </div>
            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center text-2xl mb-8 group-hover:scale-110 transition-transform">
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <h3 className="font-black text-xl text-gray-900">{s.name_en}</h3>
            <h4 className="font-bold text-lg text-blue-600 mb-4">{s.name_am}</h4>
            <p className="text-gray-400 font-medium leading-relaxed mb-6 line-clamp-3">{s.description_en}</p>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-blue-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in">
            <div className="p-10 border-b bg-gray-50/50 flex justify-between items-center">
              <h3 className="text-3xl font-black text-gray-900">Localized Service Definition</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-red-500 transition-colors"><i className="fa-solid fa-xmark text-2xl"></i></button>
            </div>
            <form onSubmit={handleSave} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                 <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest">English Details</h4>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Service Name (EN)</label>
                    <input type="text" required value={currentService.name_en || ''} onChange={(e) => setCurrentService({...currentService, name_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">Description (EN)</label>
                    <textarea rows={5} required value={currentService.description_en || ''} onChange={(e) => setCurrentService({...currentService, description_en: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none"></textarea>
                 </div>
              </div>

              <div className="space-y-6">
                 <h4 className="text-xs font-black text-green-600 uppercase tracking-widest">የአማርኛ ዝርዝር</h4>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">የአገልግሎት ስም (AM)</label>
                    <input type="text" required value={currentService.name_am || ''} onChange={(e) => setCurrentService({...currentService, name_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none font-bold" />
                 </div>
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-2 uppercase">ዝርዝር መረጃ (AM)</label>
                    <textarea rows={5} required value={currentService.description_am || ''} onChange={(e) => setCurrentService({...currentService, description_am: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl outline-none resize-none font-medium"></textarea>
                 </div>
              </div>

              <div className="md:col-span-2 space-y-6 border-t pt-10">
                 <div>
                    <label className="block text-[10px] font-black text-gray-400 mb-4 uppercase text-center">Select Visual Category (Icon)</label>
                    <div className="flex justify-center flex-wrap gap-4">
                      {icons.map(icon => (
                        <button key={icon} type="button" onClick={() => setCurrentService({ ...currentService, icon })}
                          className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all ${currentService.icon === icon ? 'bg-blue-600 text-white border-blue-600 shadow-xl' : 'bg-white text-gray-400 border-gray-100 hover:bg-gray-50'}`}>
                          <i className={`fa-solid ${icon} text-xl`}></i>
                        </button>
                      ))}
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <button type="button" onClick={() => setShowModal(false)} className="flex-grow py-5 font-black text-gray-400 hover:bg-gray-100 rounded-3xl transition-all">Discard</button>
                    <button type="submit" className="flex-grow py-5 bg-blue-600 text-white rounded-3xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">Submit Solution</button>
                 </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesManage;
