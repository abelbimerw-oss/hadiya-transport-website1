import React, { useState, useEffect } from 'react';
import api from '../../services/api';

interface ContactInfo {
  id: number;
  address_en: string;
  address_am: string;
  phone: string;
  phone2: string;
  email: string;
  email2: string;
  working_hours_en: string;
  working_hours_am: string;
  map_url: string;
  facebook: string;
  twitter: string;
  telegram: string;
  youtube: string;
}

interface ContactMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  is_read: boolean;
  replied: boolean;
  created_at: string;
}

const ContactManage: React.FC = () => {
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState<'info' | 'messages'>('info');

  useEffect(() => {
    fetchContact();
    fetchMessages();
  }, []);

  const fetchContact = async () => {
    try {
      const response = await api.get('/contact');
      setContact(response.data);
    } catch (error) {
      console.error('Error fetching contact:', error);
    }
  };

  const fetchMessages = async () => {
    try {
      const response = await api.get('/contact/messages');
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact) return;

    setSaving(true);
    try {
      await api.put('/contact', contact);
      alert('Contact information updated successfully!');
    } catch (error) {
      console.error('Error updating contact:', error);
      alert('Failed to update contact information');
    } finally {
      setSaving(false);
    }
  };

  const handleMarkAsRead = async (id: number) => {
    try {
      await api.put(`/contact/messages/${id}/read`);
      setMessages(messages.map(m => 
        m.id === id ? { ...m, is_read: true } : m
      ));
    } catch (error) {
      console.error('Error marking message as read:', error);
    }
  };

  const handleDeleteMessage = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    
    try {
      await api.delete(`/contact/messages/${id}`);
      setMessages(messages.filter(m => m.id !== id));
    } catch (error) {
      console.error('Error deleting message:', error);
      alert('Failed to delete message');
    }
  };

  const handleChange = (field: keyof ContactInfo, value: string) => {
    if (contact) {
      setContact({ ...contact, [field]: value });
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>;
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900">Manage Contact</h1>
        <p className="text-gray-500 mt-2">Update contact information and view messages</p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('info')}
          className={`px-6 py-3 rounded-xl font-bold transition-all ${
            activeTab === 'info'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Contact Information
        </button>
        <button
          onClick={() => setActiveTab('messages')}
          className={`px-6 py-3 rounded-xl font-bold transition-all relative ${
            activeTab === 'messages'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          }`}
        >
          Messages
          {messages.filter(m => !m.is_read).length > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              {messages.filter(m => !m.is_read).length}
            </span>
          )}
        </button>
      </div>

      {activeTab === 'info' && contact && (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Basic Information</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Address (EN)</label>
                <textarea
                  rows={3}
                  value={contact.address_en}
                  onChange={(e) => handleChange('address_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">አድራሻ (AM)</label>
                <textarea
                  rows={3}
                  value={contact.address_am}
                  onChange={(e) => handleChange('address_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium mb-2">Phone 1</label>
                <input
                  type="text"
                  value={contact.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone 2</label>
                <input
                  type="text"
                  value={contact.phone2 || ''}
                  onChange={(e) => handleChange('phone2', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium mb-2">Email 1</label>
                <input
                  type="email"
                  value={contact.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email 2</label>
                <input
                  type="email"
                  value={contact.email2 || ''}
                  onChange={(e) => handleChange('email2', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <div>
                <label className="block text-sm font-medium mb-2">Working Hours (EN)</label>
                <input
                  type="text"
                  value={contact.working_hours_en || ''}
                  onChange={(e) => handleChange('working_hours_en', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">የስራ ሰዓት (AM)</label>
                <input
                  type="text"
                  value={contact.working_hours_am || ''}
                  onChange={(e) => handleChange('working_hours_am', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium mb-2">Google Maps Embed URL</label>
              <input
                type="text"
                value={contact.map_url || ''}
                onChange={(e) => handleChange('map_url', e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                placeholder="https://www.google.com/maps/embed?pb=..."
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-6">Social Media</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Facebook URL</label>
                <input
                  type="url"
                  value={contact.facebook || ''}
                  onChange={(e) => handleChange('facebook', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Twitter URL</label>
                <input
                  type="url"
                  value={contact.twitter || ''}
                  onChange={(e) => handleChange('twitter', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Telegram URL</label>
                <input
                  type="url"
                  value={contact.telegram || ''}
                  onChange={(e) => handleChange('telegram', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">YouTube URL</label>
                <input
                  type="url"
                  value={contact.youtube || ''}
                  onChange={(e) => handleChange('youtube', e.target.value)}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl"
                />
              </div>
            </div>
          </div>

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
      )}

      {activeTab === 'messages' && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {messages.length === 0 ? (
            <div className="p-12 text-center text-gray-400">
              <i className="fa-solid fa-envelope text-6xl mb-4 opacity-30"></i>
              <p className="text-xl font-bold">No messages yet</p>
            </div>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Name</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Email</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Subject</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-600">Date</th>
                  <th className="px-6 py-4 text-right text-sm font-bold text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {messages.map((msg) => (
                  <tr key={msg.id} className={!msg.is_read ? 'bg-blue-50' : ''}>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        msg.is_read ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'
                      }`}>
                        {msg.is_read ? 'Read' : 'New'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-medium">{msg.name}</td>
                    <td className="px-6 py-4">{msg.email}</td>
                    <td className="px-6 py-4">{msg.subject}</td>
                    <td className="px-6 py-4">
                      {new Date(msg.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          alert(`Message: ${msg.message}`);
                          if (!msg.is_read) handleMarkAsRead(msg.id);
                        }}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                        title="View Message"
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      {!msg.is_read && (
                        <button
                          onClick={() => handleMarkAsRead(msg.id)}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          title="Mark as Read"
                        >
                          <i className="fa-solid fa-check"></i>
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="Delete"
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
      )}
    </div>
  );
};

export default ContactManage;