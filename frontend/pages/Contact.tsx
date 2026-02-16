import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import api from '../services/api';

interface ContactInfo {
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

const Contact: React.FC = () => {
  const { language } = useLanguage();
  const [contact, setContact] = useState<ContactInfo | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchContact();
  }, []);

  const fetchContact = async () => {
    try {
      const response = await api.get('/contact');
      setContact(response.data);
    } catch (error) {
      console.error('Error fetching contact:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    
    try {
      await api.post('/contact/message', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to send message');
    } finally {
      setSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (!contact) return <div className="min-h-screen bg-gray-50 py-20 mt-20">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-20 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <i className="fa-solid fa-arrow-left mr-2"></i>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            {language === 'am' ? 'ያግኙን' : 'Contact Us'}
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {language === 'am' 
              ? 'ለማንኛውም አገልግሎት ወይም ጥያቄ ያግኙን'
              : 'Get in touch with us for any inquiries or support'}
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-location-dot text-2xl"></i>
            </div>
            <h3 className="font-bold mb-2">Address</h3>
            <p className="text-gray-600 text-sm">
              {language === 'am' ? contact.address_am : contact.address_en}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-phone text-2xl"></i>
            </div>
            <h3 className="font-bold mb-2">Phone</h3>
            <p className="text-gray-600 text-sm">{contact.phone}</p>
            {contact.phone2 && <p className="text-gray-600 text-sm">{contact.phone2}</p>}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-envelope text-2xl"></i>
            </div>
            <h3 className="font-bold mb-2">Email</h3>
            <p className="text-gray-600 text-sm">{contact.email}</p>
            {contact.email2 && <p className="text-gray-600 text-sm">{contact.email2}</p>}
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-clock text-2xl"></i>
            </div>
            <h3 className="font-bold mb-2">Working Hours</h3>
            <p className="text-gray-600 text-sm">
              {language === 'am' ? contact.working_hours_am : contact.working_hours_en}
            </p>
          </div>
        </div>

        {/* Map */}
        {contact.map_url && (
          <div className="mb-16 rounded-3xl overflow-hidden h-96">
            <iframe 
              src={contact.map_url}
              className="w-full h-full"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        )}

        {/* Contact Form */}
        <div className="bg-white rounded-3xl shadow-sm p-12">
          <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
          
          {success && (
            <div className="mb-6 p-4 bg-green-50 text-green-600 rounded-xl">
              Message sent successfully!
            </div>
          )}
          
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input
                type="tel"
                name="phone"
                placeholder="Phone (optional)"
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <textarea
              name="message"
              rows={6}
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            ></textarea>

            <button
              type="submit"
              disabled={sending}
              className="px-12 py-5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {/* Social Media */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-lg font-bold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {contact.facebook && (
                <a href={contact.facebook} target="_blank" rel="noopener noreferrer" 
                   className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center hover:bg-blue-700">
                  <i className="fa-brands fa-facebook-f"></i>
                </a>
              )}
              {contact.twitter && (
                <a href={contact.twitter} target="_blank" rel="noopener noreferrer"
                   className="w-12 h-12 bg-blue-400 text-white rounded-xl flex items-center justify-center hover:bg-blue-500">
                  <i className="fa-brands fa-twitter"></i>
                </a>
              )}
              {contact.telegram && (
                <a href={contact.telegram} target="_blank" rel="noopener noreferrer"
                   className="w-12 h-12 bg-blue-500 text-white rounded-xl flex items-center justify-center hover:bg-blue-600">
                  <i className="fa-brands fa-telegram"></i>
                </a>
              )}
              {contact.youtube && (
                <a href={contact.youtube} target="_blank" rel="noopener noreferrer"
                   className="w-12 h-12 bg-red-600 text-white rounded-xl flex items-center justify-center hover:bg-red-700">
                  <i className="fa-brands fa-youtube"></i>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;