import React, { useState, useEffect, useRef } from 'react';
import api from '../../services/api';

interface Leader {
  id: number;
  name_en: string;
  name_am: string;
  position_en: string;
  position_am: string;
  bio_en: string;
  bio_am: string;
  email: string;
  phone: string;
  imageUrl: string | null;
  order_number: number;
  is_active: boolean;
}

const LeadershipManage: React.FC = () => {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentLeader, setCurrentLeader] = useState<Partial<Leader>>({});
  const [isEditing, setIsEditing] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const formData = new FormData();
      formData.append('name_en', currentLeader.name_en || '');
      formData.append('name_am', currentLeader.name_am || '');
      formData.append('position_en', currentLeader.position_en || '');
      formData.append('position_am', currentLeader.position_am || '');
      formData.append('bio_en', currentLeader.bio_en || '');
      formData.append('bio_am', currentLeader.bio_am || '');
      formData.append('email', currentLeader.email || '');
      formData.append('phone', currentLeader.phone || '');
      formData.append('order_number', (currentLeader.order_number || 0).toString());
      
      if (selectedFile) {
        formData.append('image', selectedFile);
      }

      let response;
      if (isEditing) {
        response = await api.put(`/leadership/${currentLeader.id}`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setLeaders(leaders.map(l => l.id === currentLeader.id ? response.data : l));
      } else {
        response = await api.post('/leadership', formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setLeaders([...leaders, response.data]);
      }

      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error('Error saving leader:', error);
      alert('Failed to save leader');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this leader?')) return;
    
    try {
      await api.delete(`/leadership/${id}`);
      setLeaders(leaders.filter(l => l.id !== id));
    } catch (error) {
      console.error('Error deleting leader:', error);
      alert('Failed to delete leader');
    }
  };

  const resetForm = () => {
    setCurrentLeader({});
    setSelectedFile(null);
    setPreviewUrl(null);
    setIsEditing(false);
  };

  const openModal = (leader?: Leader) => {
    if (leader) {
      setCurrentLeader({ ...leader });
      setPreviewUrl(leader.imageUrl);
    } else {
      setCurrentLeader({
        order_number: leaders.length + 1,
        is_active: true
      });
    }
    setIsEditing(!!leader);
    setShowModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900">Leadership Team</h1>
          <p className="text-gray-500 mt-2">Manage your organization's leadership</p>
        </div>
        <button
          onClick={() => openModal()}
          className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700"
        >
          <i className="fa-solid fa-plus mr-2"></i>
          Add New Leader
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">Loading...</div>
        ) : leaders.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <i className="fa-solid fa-users text-6xl mb-4 opacity-30"></i>
            <p className="text-xl font-bold">No leaders found</p>
            <p className="mt-2">Click "Add New Leader" to create one</p>
          </div>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Photo</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Name</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Position</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Order</th>
                <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {leaders.map((leader) => (
                <tr key={leader.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <img 
                      src={leader.imageUrl || 'https://via.placeholder.com/50'} 
                      alt={leader.name_en}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </td>
                  <td className="px-6 py-4 font-medium">
                    <div>{leader.name_en}</div>
                    <div className="text-sm text-gray-500">{leader.name_am}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div>{leader.position_en}</div>
                    <div className="text-sm text-gray-500">{leader.position_am}</div>
                  </td>
                  <td className="px-6 py-4">{leader.order_number}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button
                      onClick={() => openModal(leader)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <i className="fa-solid fa-edit"></i>
                    </button>
                    <button
                      onClick={() => handleDelete(leader.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                {isEditing ? 'Edit Leader' : 'Add New Leader'}
              </h2>
              <button
                onClick={() => {
                  setShowModal(false);
                  resetForm();
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fa-solid fa-times text-2xl"></i>
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-6">
              {/* Image */}
              <div>
                <label className="block text-sm font-medium mb-2">Photo</label>
                <div className="flex items-start space-x-6">
                  {previewUrl && (
                    <div className="relative">
                      <img 
                        src={previewUrl} 
                        alt="Preview" 
                        className="w-24 h-24 rounded-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full text-sm"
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
                      className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      {previewUrl ? 'Change Photo' : 'Select Photo'}
                    </button>
                  </div>
                </div>
              </div>

              {/* Bilingual Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Name (EN) *</label>
                  <input
                    type="text"
                    value={currentLeader.name_en || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, name_en: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ስም (AM)</label>
                  <input
                    type="text"
                    value={currentLeader.name_am || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, name_am: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Position (EN) *</label>
                  <input
                    type="text"
                    value={currentLeader.position_en || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, position_en: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">ሥራ (AM)</label>
                  <input
                    type="text"
                    value={currentLeader.position_am || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, position_am: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Bio (EN)</label>
                  <textarea
                    rows={4}
                    value={currentLeader.bio_en || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, bio_en: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">የህይወት ታሪክ (AM)</label>
                  <textarea
                    rows={4}
                    value={currentLeader.bio_am || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, bio_am: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={currentLeader.email || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, email: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <input
                    type="text"
                    value={currentLeader.phone || ''}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, phone: e.target.value })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Display Order</label>
                  <input
                    type="number"
                    value={currentLeader.order_number || 0}
                    onChange={(e) => setCurrentLeader({ ...currentLeader, order_number: parseInt(e.target.value) })}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    resetForm();
                  }}
                  className="px-6 py-2 border rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {isEditing ? 'Update' : 'Create'} Leader
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LeadershipManage;