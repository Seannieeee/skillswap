"use client";

import React, { useState } from 'react';
import { Search, Send, MoreVertical, Paperclip } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

interface Message {
  id: number;
  text: string;
  time: string;
  isSent: boolean;
}

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  avatarBg: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

const Messages = () => {
  const { user } = useAuthContext();
  const [selectedConversation, setSelectedConversation] = useState(1);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // TODO: Replace with actual data fetched using user.uid
  const conversations: Conversation[] = [
    {
      id: 1,
      name: 'Sarah Miller',
      avatar: 'SM',
      avatarBg: 'bg-orange-500',
      lastMessage: 'Thanks for the guitar lesson! See you next week.',
      time: '2m ago',
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: 'John Doe',
      avatar: 'JD',
      avatarBg: 'bg-indigo-600',
      lastMessage: 'Can we reschedule our React session?',
      time: '1h ago',
      unread: 0,
      online: true
    },
    {
      id: 3,
      name: 'Alex Kim',
      avatar: 'AK',
      avatarBg: 'bg-green-600',
      lastMessage: 'The UI/UX design session was amazing!',
      time: '3h ago',
      unread: 1,
      online: false
    },
    {
      id: 4,
      name: 'Emma Davis',
      avatar: 'ED',
      avatarBg: 'bg-purple-600',
      lastMessage: 'Do you have any photography tips?',
      time: '1d ago',
      unread: 0,
      online: false
    },
    {
      id: 5,
      name: 'Mike Johnson',
      avatar: 'MJ',
      avatarBg: 'bg-blue-600',
      lastMessage: 'Great session today, thanks!',
      time: '2d ago',
      unread: 0,
      online: false
    }
  ];

  const messages: Record<number, Message[]> = {
    1: [
      { id: 1, text: 'Hi! I\'m really interested in learning guitar. Can we schedule a session?', time: '10:30 AM', isSent: true },
      { id: 2, text: 'Sure! I\'d be happy to help. How about this Saturday at 2 PM?', time: '10:32 AM', isSent: false },
      { id: 3, text: 'Perfect! That works for me. What should I prepare?', time: '10:35 AM', isSent: true },
      { id: 4, text: 'Just bring your guitar and a notebook. We\'ll start with basic chords.', time: '10:36 AM', isSent: false },
      { id: 5, text: 'Thanks for the guitar lesson! See you next week.', time: '2:15 PM', isSent: false }
    ],
    2: [
      { id: 1, text: 'Hey! Ready for our React session tomorrow?', time: '9:00 AM', isSent: false },
      { id: 2, text: 'Yes! Looking forward to it.', time: '9:15 AM', isSent: true },
      { id: 3, text: 'Can we reschedule our React session?', time: '11:30 AM', isSent: false }
    ],
    3: [
      { id: 1, text: 'Thanks for accepting my UI/UX design request!', time: 'Yesterday', isSent: true },
      { id: 2, text: 'The UI/UX design session was amazing!', time: '3h ago', isSent: false }
    ]
  };

  const currentConversation = conversations.find(c => c.id === selectedConversation);
  const currentMessages = messages[selectedConversation] || [];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // TODO: Send message to Firebase using user.uid
      console.log('Sending message from user:', user?.uid);
      console.log('Message:', messageText);
      setMessageText('');
    }
  };

  return (
    <div>
      <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 h-[calc(100vh-250px)] min-h-[500px]">
        {/* Conversations List */}
        <div className="lg:col-span-1 bg-white rounded-xl lg:rounded-2xl border border-gray-100 overflow-hidden flex flex-col">
          {/* Search */}
          <div className="p-3 lg:p-4 border-b border-gray-100">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
            </div>
          </div>

          {/* Conversation List */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv.id)}
                className={`w-full p-3 lg:p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
                  selectedConversation === conv.id ? 'bg-indigo-50' : ''
                }`}
              >
                <div className="relative flex-shrink-0">
                  <div className={`${conv.avatarBg} w-10 h-10 lg:w-12 lg:h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                    {conv.avatar}
                  </div>
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div className="flex-1 min-w-0 text-left">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">{conv.name}</h3>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{conv.time}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                    {conv.unread > 0 && (
                      <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
                        {conv.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2 bg-white rounded-xl lg:rounded-2xl border border-gray-100 flex flex-col overflow-hidden">
          {/* Chat Header */}
          {currentConversation && (
            <div className="p-3 lg:p-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className={`${currentConversation.avatarBg} w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm`}>
                    {currentConversation.avatar}
                  </div>
                  {currentConversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm lg:text-base">{currentConversation.name}</h3>
                  <p className="text-xs text-gray-500">{currentConversation.online ? 'Online' : 'Offline'}</p>
                </div>
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MoreVertical size={20} className="text-gray-600" />
              </button>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3 lg:p-4 space-y-3 lg:space-y-4">
            {currentMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isSent ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[85%] sm:max-w-[70%] ${msg.isSent ? 'order-2' : 'order-1'}`}>
                  <div
                    className={`rounded-2xl px-3 py-2 lg:px-4 lg:py-2.5 ${
                      msg.isSent
                        ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p className="text-sm break-words">{msg.text}</p>
                  </div>
                  <p className={`text-xs text-gray-500 mt-1 ${msg.isSent ? 'text-right' : 'text-left'}`}>
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-3 lg:p-4 border-t border-gray-100">
            <div className="flex items-end gap-2">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0 hidden sm:block">
                <Paperclip size={20} className="text-gray-600" />
              </button>
              <div className="flex-1">
                <textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Type a message..."
                  rows={1}
                  className="w-full px-3 py-2 lg:px-4 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none text-sm"
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                className={`p-2.5 lg:p-3 rounded-xl transition-all flex-shrink-0 ${
                  messageText.trim()
                    ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white hover:shadow-lg'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <Send size={18} className="lg:w-5 lg:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;