"use client";

import React, { useState } from 'react';
import { Search, Filter, BookOpen, Plus, X, MapPin, Clock, ArrowLeftRight } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

const SkillCatalog = () => {
  const { user } = useAuthContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showOfferModal, setShowOfferModal] = useState(false);
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [filterType, setFilterType] = useState('all'); // all, offers, requests
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = [
    'All Categories',
    'Music',
    'Technology',
    'Art & Design',
    'Language',
    'Cooking & Culinary',
    'Sports & Fitness',
    'Business & Finance',
    'Photography & Video',
    'Writing & Literature',
    'Health & Wellness',
    'Crafts & DIY',
    'Dance & Performance',
    'Science & Math',
    'Gaming & Esports',
    'Other'
  ];

  // TODO: Fetch actual skills from Firebase using user.uid to exclude own posts
  const skillFeed = [
    {
      id: 1,
      type: 'offer',
      title: 'Beginner Guitar Lessons',
      category: 'Music',
      description: 'I can teach basic chords, strumming patterns, and easy songs for beginners.',
      mode: 'Either',
      location: 'Olongapo City',
      availability: 'Weekends only',
      exchange: 'I\'d like to learn video editing or cooking.',
      instructor: 'John Doe',
      avatar: 'JD',
      avatarBg: 'bg-indigo-600',
      categoryColor: 'bg-indigo-600'
    },
    {
      id: 2,
      type: 'request',
      title: 'Python Programming',
      category: 'Technology',
      description: 'I\'d like to learn Python basics, data structures, and simple automation scripts.',
      mode: 'Online',
      location: '',
      availability: 'Weekdays after 6 PM',
      exchange: 'I can teach Photoshop or English grammar.',
      instructor: 'Sarah Miller',
      avatar: 'SM',
      avatarBg: 'bg-orange-500',
      categoryColor: 'bg-orange-500'
    },
    {
      id: 3,
      type: 'offer',
      title: 'Basic Photoshop Editing',
      category: 'Art & Design',
      description: 'Learn photo retouching, color correction, and basic graphic design with Photoshop.',
      mode: 'Online',
      location: '',
      availability: 'Flexible schedule',
      exchange: 'Would love to learn guitar or cooking.',
      instructor: 'Alex Kim',
      avatar: 'AK',
      avatarBg: 'bg-green-600',
      categoryColor: 'bg-green-500'
    }
  ];

  const filteredFeed = skillFeed.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || item.type === filterType;
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesType && matchesCategory;
  });

  // Offer Form Component
  const OfferForm = () => {
    const [formData, setFormData] = useState({
      skillName: '',
      category: '',
      description: '',
      mode: '',
      location: '',
      availability: '',
      exchange: '',
      contact: '',
      notes: ''
    });

    const handleSubmit = () => {
      // TODO: Save offer to Firebase with user.uid as creator
      console.log('Creating skill offer for user:', user?.uid);
      console.log('Offer data:', formData);
      setShowOfferModal(false);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
            <h2 className="text-2xl font-bold text-gray-900">Offer a Skill</h2>
            <button onClick={() => setShowOfferModal(false)} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skill Name / Title *</label>
              <input
                type="text"
                placeholder="e.g., Beginner Guitar Lessons"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.skillName}
                onChange={(e) => setFormData({...formData, skillName: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skill Category *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="">Select a category</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description / Details *</label>
              <textarea
                placeholder="Describe what you will teach..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Teaching Mode *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.mode}
                onChange={(e) => setFormData({...formData, mode: e.target.value})}
              >
                <option value="">Select mode</option>
                <option value="online">Online (Zoom, Meet)</option>
                <option value="in-person">In-person</option>
                <option value="either">Either</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location (if in-person)</label>
              <input
                type="text"
                placeholder="e.g., Olongapo City, Subic"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Availability / Schedule *</label>
              <input
                type="text"
                placeholder="e.g., Weekends only, Weekdays after 5 PM"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.availability}
                onChange={(e) => setFormData({...formData, availability: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Request (Optional)</label>
              <input
                type="text"
                placeholder="e.g., I'd like to learn video editing or cooking"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.exchange}
                onChange={(e) => setFormData({...formData, exchange: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Preference *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
              >
                <option value="">Select preference</option>
                <option value="in-app">In-app chat</option>
                <option value="email">Email</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
              <textarea
                placeholder="Any extra information..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowOfferModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
              >
                Post Offer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Request Form Component
  const RequestForm = () => {
    const [formData, setFormData] = useState({
      skillName: '',
      category: '',
      description: '',
      mode: '',
      location: '',
      availability: '',
      exchange: '',
      contact: '',
      notes: ''
    });

    const handleSubmit = () => {
      // TODO: Save request to Firebase with user.uid as creator
      console.log('Creating skill request for user:', user?.uid);
      console.log('Request data:', formData);
      setShowRequestModal(false);
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl max-w-2xl w-full my-8 max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between rounded-t-2xl">
            <h2 className="text-2xl font-bold text-gray-900">Request a Skill</h2>
            <button onClick={() => setShowRequestModal(false)} className="text-gray-400 hover:text-gray-600">
              <X size={24} />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skill Name / Title *</label>
              <input
                type="text"
                placeholder="e.g., Guitar Basics, Python Programming"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.skillName}
                onChange={(e) => setFormData({...formData, skillName: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Skill Category *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
              >
                <option value="">Select a category</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description / Details *</label>
              <textarea
                placeholder="Describe what you want to learn..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Learning Mode *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.mode}
                onChange={(e) => setFormData({...formData, mode: e.target.value})}
              >
                <option value="">Select mode</option>
                <option value="online">Online (Zoom, Meet)</option>
                <option value="in-person">In-person</option>
                <option value="either">Either</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location (if in-person)</label>
              <input
                type="text"
                placeholder="e.g., Olongapo City, Subic"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.location}
                onChange={(e) => setFormData({...formData, location: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Availability / Schedule *</label>
              <input
                type="text"
                placeholder="e.g., Weekends only, Evenings 6-9 PM"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.availability}
                onChange={(e) => setFormData({...formData, availability: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Exchange Offer (Optional)</label>
              <input
                type="text"
                placeholder="e.g., I can teach Photoshop or English grammar"
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.exchange}
                onChange={(e) => setFormData({...formData, exchange: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Contact Preference *</label>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.contact}
                onChange={(e) => setFormData({...formData, contact: e.target.value})}
              >
                <option value="">Select preference</option>
                <option value="in-app">In-app chat</option>
                <option value="email">Email</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
              <textarea
                placeholder="Any extra information..."
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setShowRequestModal(false)}
                className="flex-1 px-6 py-3 border border-gray-300 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleSubmit}
                className="flex-1 px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition-colors"
              >
                Post Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const handleInteraction = (skillId: number, skillType: string) => {
    // TODO: Create swap request or interest in Firebase
    console.log('User interaction:', {
      userId: user?.uid,
      skillId,
      skillType,
      action: skillType === 'offer' ? 'learn' : 'teach'
    });
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Skill Feed 🎨</h1>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => setShowOfferModal(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors font-medium text-sm"
          >
            <Plus size={18} />
            Offer Skill
          </button>
          <button
            onClick={() => setShowRequestModal(true)}
            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-colors font-medium text-sm"
          >
            <Plus size={18} />
            Request Skill
          </button>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="space-y-3 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
          >
            <Filter size={20} />
            <span className="font-medium">Filters</span>
          </button>
        </div>

        {/* Filter Options */}
        {showFilters && (
          <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setFilterType('all')}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    filterType === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setFilterType('offer')}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    filterType === 'offer'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Offers
                </button>
                <button
                  onClick={() => setFilterType('request')}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                    filterType === 'request'
                      ? 'bg-orange-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Requests
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Categories</option>
                {categories.slice(1).map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Feed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {filteredFeed.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className={`${item.categoryColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}>
                  {item.category}
                </span>
                <span className={`${
                  item.type === 'offer' ? 'bg-indigo-100 text-indigo-700' : 'bg-orange-100 text-orange-700'
                } text-xs font-semibold px-3 py-1 rounded-full`}>
                  {item.type === 'offer' ? 'Offering' : 'Seeking'}
                </span>
              </div>
              <div className="bg-gray-50 p-2 rounded-lg">
                <BookOpen size={20} className="text-gray-600" />
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{item.description}</p>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <MapPin size={14} className="flex-shrink-0" />
                <span>{item.mode}{item.location ? ` • ${item.location}` : ''}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Clock size={14} className="flex-shrink-0" />
                <span>{item.availability}</span>
              </div>
              {item.exchange && (
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <ArrowLeftRight size={14} className="flex-shrink-0" />
                  <span className="line-clamp-1">{item.exchange}</span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3 mb-4 pt-4 border-t border-gray-100">
              <div className={`${item.avatarBg} w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0`}>
                {item.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-gray-900 truncate">{item.instructor}</p>
              </div>
            </div>

            <button 
              onClick={() => handleInteraction(item.id, item.type)}
              className={`w-full ${
                item.type === 'offer'
                  ? 'bg-gradient-to-r from-indigo-600 to-indigo-500'
                  : 'bg-gradient-to-r from-orange-500 to-orange-400'
              } text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all`}
            >
              {item.type === 'offer' ? '📚 Learn This' : '🤝 I Can Teach'}
            </button>
          </div>
        ))}
      </div>

      {filteredFeed.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen size={32} className="text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">No skills found</p>
          <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
        </div>
      )}

      {/* Modals */}
      {showOfferModal && <OfferForm />}
      {showRequestModal && <RequestForm />}
    </div>
  );
};

export default SkillCatalog;