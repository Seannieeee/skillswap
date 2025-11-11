"use client";

import React from 'react';
import { CalendarCheck, Bell, Mail, TrendingUp } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

const Notifications = () => {
  const { user } = useAuthContext();

  // TODO: Fetch actual notifications from Firebase using user.uid
  const notifications = [
    {
      id: 1,
      type: 'success',
      title: 'Your swap request has been accepted!',
      message: 'John Doe accepted your request for "React Development". Session scheduled for Oct 30 at 2:00 PM.',
      time: '2 minutes ago',
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-500',
      icon: <CalendarCheck size={24} className="text-white" />,
      read: false
    },
    {
      id: 2,
      type: 'info',
      title: 'New skill request received',
      message: 'Alex Kim wants to learn "Guitar Lessons" from you. Review and respond to the request.',
      time: '1 hour ago',
      bgColor: 'bg-indigo-50',
      iconBg: 'bg-indigo-500',
      icon: <Bell size={24} className="text-white" />,
      read: false
    },
    {
      id: 3,
      type: 'warning',
      title: 'Reminder: Upcoming session tomorrow',
      message: 'Don\'t forget your "UI/UX Design" session with Sarah Miller tomorrow at 10:00 AM.',
      time: '5 hours ago',
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-500',
      icon: <Mail size={24} className="text-white" />,
      read: true
    },
    {
      id: 4,
      type: 'completed',
      title: 'Session completed',
      message: 'Your "Web Development Basics" session has been marked as complete. Leave feedback for your partner!',
      time: '1 day ago',
      bgColor: 'bg-gray-50',
      iconBg: 'bg-gray-500',
      icon: <TrendingUp size={24} className="text-white" />,
      read: true
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = (notificationId: number) => {
    // TODO: Update notification status in Firebase
    console.log('Marking notification as read for user:', user?.uid);
    console.log('Notification ID:', notificationId);
  };

  const handleMarkAllAsRead = () => {
    // TODO: Mark all notifications as read in Firebase
    console.log('Marking all notifications as read for user:', user?.uid);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications 🔔</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-600 mt-1">
              You have {unreadCount} unread notification{unreadCount !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="space-y-4">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`${notif.bgColor} rounded-2xl p-6 border ${
              notif.read ? 'border-gray-100' : 'border-indigo-200'
            } ${!notif.read ? 'shadow-sm' : ''} transition-all hover:shadow-md cursor-pointer`}
            onClick={() => !notif.read && handleMarkAsRead(notif.id)}
          >
            <div className="flex items-start gap-4">
              <div className={`${notif.iconBg} p-3 rounded-xl flex-shrink-0`}>
                {notif.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-gray-900 mb-1">{notif.title}</h3>
                  {!notif.read && (
                    <span className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-2"></span>
                  )}
                </div>
                <p className="text-sm text-gray-700 mb-2">{notif.message}</p>
                <p className="text-xs text-gray-500">{notif.time}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {notifications.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bell size={32} className="text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">No notifications</p>
          <p className="text-gray-400 text-sm">You're all caught up!</p>
        </div>
      )}
    </div>
  );
};

export default Notifications;