
import React, { useState, useEffect } from 'react';
import { User } from '../../types';
import api from '../../services/api';

const UsersManage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState<Partial<User>>({});
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      // Backend Endpoint: GET /api/users
      const response = await api.get('/users').catch(() => ({ data: [] })); 
      // Fallback for demo if backend isn't live yet
      setUsers(response.data.length ? response.data : [
        { id: '1', name: 'System Admin', email: 'admin@hadiya.com', role: 'admin' },
        { id: '2', name: 'Regional Staff', email: 'staff@ce-transport.gov', role: 'staff' }
      ]);
    } catch (err) {
      console.error('Failed to fetch users', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // Backend Endpoint: PUT /api/users/:id
        await api.put(`/users/${currentUser.id}`, currentUser);
        setUsers(users.map(u => u.id === currentUser.id ? { ...u, ...currentUser } as User : u));
      } else {
        // Backend Endpoint: POST /api/users
        const response = await api.post('/users', currentUser);
        setUsers([...users, response.data]);
      }
      setShowModal(false);
    } catch (err) {
      alert('Action failed. Check console for details.');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Revoke access for this user?')) return;
    try {
      // Backend Endpoint: DELETE /api/users/:id
      await api.delete(`/users/${id}`);
      setUsers(users.filter(u => u.id !== id));
    } catch (err) {
      alert('Delete failed.');
    }
  };

  const openModal = (user?: User) => {
    setCurrentUser(user ? { ...user } : { role: 'staff' });
    setIsEditing(!!user);
    setShowModal(true);
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Access Control</h1>
          <p className="text-gray-500 font-medium">Manage administrative and regional staff accounts.</p>
        </div>
        <button
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center shadow-xl shadow-blue-200 transition-all transform hover:-translate-y-1"
        >
          <i className="fa-solid fa-user-plus mr-3"></i>
          Create Account
        </button>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center text-gray-400">
            <i className="fa-solid fa-circle-notch fa-spin text-4xl mb-4 text-blue-600"></i>
            <p className="font-bold">Syncing user database...</p>
          </div>
        ) : (
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">
                <th className="px-8 py-5">User Identity</th>
                <th className="px-8 py-5">Access Level</th>
                <th className="px-8 py-5 text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((u) => (
                <tr key={u.id} className="group hover:bg-gray-50/30 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 font-black mr-4 shadow-sm group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-gray-900 text-lg">{u.name}</div>
                        <div className="text-sm text-gray-400 font-medium">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                      u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right space-x-3">
                    <button onClick={() => openModal(u)} className="p-3 text-blue-500 hover:bg-blue-50 rounded-xl transition-all"><i className="fa-solid fa-pen-nib"></i></button>
                    <button onClick={() => handleDelete(u.id)} className="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-all"><i className="fa-solid fa-trash-can"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-6">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
              <h3 className="text-2xl font-black text-gray-900">{isEditing ? 'Modify Account' : 'New Identity'}</h3>
              <button onClick={() => setShowModal(false)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-200 transition-colors text-gray-400"><i className="fa-solid fa-xmark text-xl"></i></button>
            </div>
            <form onSubmit={handleSave} className="p-8 space-y-6">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                <input
                  type="text" required
                  value={currentUser.name || ''}
                  onChange={(e) => setCurrentUser({ ...currentUser, name: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                <input
                  type="email" required
                  value={currentUser.email || ''}
                  onChange={(e) => setCurrentUser({ ...currentUser, email: e.target.value })}
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-2">Role Permissions</label>
                <select
                  value={currentUser.role || 'staff'}
                  onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value as any })}
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold"
                >
                  <option value="staff">Standard Staff</option>
                  <option value="admin">System Administrator</option>
                </select>
              </div>
              <div className="pt-6 flex gap-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-grow py-4 rounded-2xl font-black text-gray-500 hover:bg-gray-100 transition-all">Cancel</button>
                <button type="submit" className="flex-grow py-4 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all">
                  {isEditing ? 'Confirm Update' : 'Initialize Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersManage;
