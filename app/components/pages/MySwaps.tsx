"use client";

import React, { useState } from 'react';
import { User, Clock, MapPin, Calendar, MessageSquare, CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

const MySwaps = () => {
  const { user } = useAuthContext();
  const [activeTab, setActiveTab] = useState('received'); // received, sent, active

  // TODO: Replace with actual data fetched using user.uid from Firebase
  // Sample data for received requests
  const receivedRequests = [
    {
      id: 1,
      requester: 'Sarah Miller',
      avatar: 'SM',
      avatarBg: 'bg-orange-500',
      skillRequested: 'Beginner Guitar Lessons',
      mySkill: 'Guitar Teaching',
      message: "I'm really interested in learning guitar basics. I have no prior experience but I'm very motivated!",
      preferredTime: 'Oct 30, 2025 at 2:00 PM',
      mode: 'Online',
      theirOffer: 'I can teach Photoshop basics in return',
      status: 'pending',
      requestedAt: '2 hours ago'
    },
    {
      id: 2,
      requester: 'John Doe',
      avatar: 'JD',
      avatarBg: 'bg-indigo-600',
      skillRequested: 'Basic Photoshop Editing',
      mySkill: 'Photoshop Teaching',
      message: "I want to learn photo editing for my social media. Can you help me with basic retouching?",
      preferredTime: 'Nov 2, 2025 at 4:00 PM',
      mode: 'In-person',
      location: 'Olongapo City',
      theirOffer: 'I can teach web development basics',
      status: 'pending',
      requestedAt: '1 day ago'
    }
  ];

  // Sample data for sent requests
  const sentRequests = [
    {
      id: 3,
      recipient: 'Alex Kim',
      avatar: 'AK',
      avatarBg: 'bg-green-600',
      skillRequested: 'Python Programming',
      theirSkill: 'Python Teaching',
      message: "I'd like to learn Python for data analysis. I have some coding background.",
      preferredTime: 'Nov 5, 2025 at 6:00 PM',
      mode: 'Online',
      myOffer: 'I can teach guitar in return',
      status: 'pending',
      sentAt: '3 hours ago'
    }
  ];

  // Sample data for active swaps
  const activeSwaps = [
    {
      id: 4,
      partner: 'Emma Watson',
      avatar: 'EW',
      avatarBg: 'bg-purple-600',
      skillLearning: 'Video Editing',
      skillTeaching: 'Guitar Basics',
      scheduledTime: 'Oct 28, 2025 at 3:00 PM',
      mode: 'Online',
      status: 'confirmed'
    }
  ];

  const RequestCard = ({ request, type }: { request: any; type: 'received' | 'sent' }) => {
    const [localStatus, setLocalStatus] = useState(request.status);
    const [showConfirmation, setShowConfirmation] = useState(false);

    const handleAccept = () => {
      // TODO: Update Firebase with user.uid
      console.log('User accepting request:', user?.uid);
      setLocalStatus('accepted');
      setShowConfirmation(true);
      setTimeout(() => setShowConfirmation(false), 5000);
    };

    const handleDecline = () => {
      // TODO: Update Firebase with user.uid
      console.log('User declining request:', user?.uid);
      setLocalStatus('declined');
    };

    return (
      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className={`${type === 'received' ? request.avatarBg : request.avatarBg} w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0`}>
              {type === 'received' ? request.avatar : request.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-gray-900 text-sm sm:text-base truncate">
                {type === 'received' ? request.requester : request.recipient}
              </p>
              <p className="text-xs text-gray-500">
                {type === 'received' ? request.requestedAt : request.sentAt}
              </p>
            </div>
          </div>
          <span className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap flex-shrink-0 ${
            localStatus === 'pending' ? 'bg-yellow-100 text-yellow-700' :
            localStatus === 'accepted' ? 'bg-green-100 text-green-700' :
            'bg-red-100 text-red-700'
          }`}>
            {localStatus === 'pending' ? '⏳ Pending' :
             localStatus === 'accepted' ? '✓ Accepted' :
             '✗ Declined'}
          </span>
        </div>

        {/* Skill Info */}
        <div className="bg-indigo-50 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="bg-indigo-600 p-1 sm:p-1.5 rounded-lg">
              <User size={12} className="text-white sm:w-3.5 sm:h-3.5" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">Skill Requested:</p>
          </div>
          <p className="text-sm sm:text-base font-bold text-indigo-700">{request.skillRequested}</p>
        </div>

        {/* Message */}
        <div className="mb-3 sm:mb-4">
          <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2">Message:</p>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-xs sm:text-sm text-gray-700 italic">"{request.message}"</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 gap-3 mb-3 sm:mb-4">
          <div className="flex items-start gap-2">
            <Calendar size={14} className="text-gray-400 mt-0.5 flex-shrink-0 sm:w-4 sm:h-4" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">Preferred Time</p>
              <p className="text-xs sm:text-sm font-medium text-gray-900 break-words">{request.preferredTime}</p>
            </div>
          </div>
          <div className="flex items-start gap-2">
            <MapPin size={14} className="text-gray-400 mt-0.5 flex-shrink-0 sm:w-4 sm:h-4" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">Mode</p>
              <p className="text-xs sm:text-sm font-medium text-gray-900 break-words">
                {request.mode}{request.location ? ` • ${request.location}` : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Exchange Offer */}
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-3 sm:mb-4">
          <div className="flex items-center gap-2 mb-1">
            <ArrowRight size={12} className="text-orange-600 sm:w-3.5 sm:h-3.5" />
            <p className="text-xs font-semibold text-orange-700">
              {type === 'received' ? 'Their Offer:' : 'Your Offer:'}
            </p>
          </div>
          <p className="text-xs sm:text-sm text-gray-700">
            {type === 'received' ? request.theirOffer : request.myOffer}
          </p>
        </div>

        {/* Action Buttons - Only for received requests */}
        {type === 'received' && localStatus === 'pending' && (
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleAccept}
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white font-semibold py-3 rounded-xl hover:bg-green-600 transition-colors text-sm sm:text-base"
            >
              <CheckCircle size={16} className="sm:w-4.5 sm:h-4.5" />
              Accept
            </button>
            <button
              onClick={handleDecline}
              className="flex-1 flex items-center justify-center gap-2 bg-white text-red-600 border-2 border-red-200 font-semibold py-3 rounded-xl hover:bg-red-50 transition-colors text-sm sm:text-base"
            >
              <XCircle size={16} className="sm:w-4.5 sm:h-4.5" />
              Decline
            </button>
          </div>
        )}

        {/* Confirmation Message */}
        {showConfirmation && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg sm:rounded-xl p-3 sm:p-4 flex items-start gap-2 sm:gap-3 animate-in fade-in">
            <div className="bg-green-500 p-1 rounded-full flex-shrink-0 mt-0.5">
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs sm:text-sm text-green-800 font-semibold">Swap Confirmed! 🎉</p>
              <p className="text-xs text-green-700 mt-1">
                Both parties will receive notifications with meeting details.
              </p>
            </div>
          </div>
        )}

        {/* Status Messages */}
        {localStatus === 'accepted' && !showConfirmation && (
          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg sm:rounded-xl p-3 text-center">
            <p className="text-xs sm:text-sm text-green-700 font-medium">✓ You accepted this request</p>
          </div>
        )}
        {localStatus === 'declined' && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-lg sm:rounded-xl p-3 text-center">
            <p className="text-xs sm:text-sm text-red-700 font-medium">✗ You declined this request</p>
          </div>
        )}
        {type === 'sent' && localStatus === 'pending' && (
          <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg sm:rounded-xl p-3 text-center">
            <p className="text-xs sm:text-sm text-yellow-700 font-medium">⏳ Waiting for response...</p>
          </div>
        )}
      </div>
    );
  };

  const ActiveSwapCard = ({ swap }: { swap: any }) => {
    return (
      <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-100 p-4 sm:p-6 hover:shadow-lg transition-shadow">
        {/* Header */}
        <div className="flex items-start justify-between mb-4 gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
            <div className={`${swap.avatarBg} w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0`}>
              {swap.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-gray-900 text-sm sm:text-base truncate">{swap.partner}</p>
              <span className="inline-block px-2 sm:px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold mt-1">
                ✓ Active Swap
              </span>
            </div>
          </div>
        </div>

        {/* Exchange Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
          <div className="bg-indigo-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
            <p className="text-xs text-gray-600 mb-1">You're Learning</p>
            <p className="font-bold text-indigo-700 text-sm sm:text-base">{swap.skillLearning}</p>
          </div>
          <div className="bg-orange-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
            <p className="text-xs text-gray-600 mb-1">You're Teaching</p>
            <p className="font-bold text-orange-700 text-sm sm:text-base">{swap.skillTeaching}</p>
          </div>
        </div>

        {/* Meeting Details */}
        <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 space-y-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Calendar size={16} className="text-gray-400 flex-shrink-0 sm:w-4.5 sm:h-4.5" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">Scheduled Session</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">{swap.scheduledTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            <MapPin size={16} className="text-gray-400 flex-shrink-0 sm:w-4.5 sm:h-4.5" />
            <div className="min-w-0 flex-1">
              <p className="text-xs text-gray-500">Mode</p>
              <p className="text-xs sm:text-sm font-semibold text-gray-900">{swap.mode}</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-semibold py-3 rounded-xl hover:bg-indigo-700 transition-colors text-sm sm:text-base">
          <MessageSquare size={16} className="sm:w-4.5 sm:h-4.5" />
          Message
        </button>
      </div>
    );
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">My Swaps 🤝</h1>
        <p className="text-gray-600">Manage your skill exchange requests and active sessions</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          onClick={() => setActiveTab('received')}
          className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap text-sm sm:text-base ${
            activeTab === 'received'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span className="hidden sm:inline">📥 Received ({receivedRequests.length})</span>
          <span className="sm:hidden">📥 Received</span>
        </button>
        <button
          onClick={() => setActiveTab('sent')}
          className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap text-sm sm:text-base ${
            activeTab === 'sent'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span className="hidden sm:inline">📤 Sent ({sentRequests.length})</span>
          <span className="sm:hidden">📤 Sent</span>
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap text-sm sm:text-base ${
            activeTab === 'active'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <span className="hidden sm:inline">✓ Active ({activeSwaps.length})</span>
          <span className="sm:hidden">✓ Active</span>
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 sm:gap-6">
        {activeTab === 'received' && receivedRequests.map(request => (
          <RequestCard key={request.id} request={request} type="received" />
        ))}
        {activeTab === 'sent' && sentRequests.map(request => (
          <RequestCard key={request.id} request={request} type="sent" />
        ))}
        {activeTab === 'active' && activeSwaps.map(swap => (
          <ActiveSwapCard key={swap.id} swap={swap} />
        ))}
      </div>

      {/* Empty State */}
      {((activeTab === 'received' && receivedRequests.length === 0) ||
        (activeTab === 'sent' && sentRequests.length === 0) ||
        (activeTab === 'active' && activeSwaps.length === 0)) && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare size={32} className="text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">No {activeTab} requests</p>
          <p className="text-gray-400 text-sm">
            {activeTab === 'received' && "You haven't received any swap requests yet."}
            {activeTab === 'sent' && "You haven't sent any swap requests yet."}
            {activeTab === 'active' && "You don't have any active swaps yet."}
          </p>
        </div>
      )}
    </div>
  );
};

export default MySwaps;