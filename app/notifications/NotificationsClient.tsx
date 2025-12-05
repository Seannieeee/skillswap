// ============================================
// FILE 2: app/notifications/NotificationsClient.tsx (Client Component)
// ============================================
"use client";

import React, { useState, useEffect } from 'react';
import { CalendarCheck, Bell, Mail, TrendingUp } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';
import type { Notification } from '@/lib/interfaces';

const NotificationsClient: React.FC = () => {
  const { user } = useAuthContext();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        setLoading(true);
        
        // TODO: Replace with actual API call
        // const response = await notificationService.getNotifications();
        
        // Mock data
        const mockNotifications: Notification[] = [
          {
            id: '1',
            type: 'success',
            title: 'Your swap request has been accepted!',
            message: 'John Doe accepted your request for "React Development". Session scheduled for Oct 30 at 2:00 PM.',
            timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
            read: false
          },
          {
            id: '2',
            type: 'info',
            title: 'New skill request received',
            message: 'Alex Kim wants to learn "Guitar Lessons" from you. Review and respond to the request.',
            timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
            read: false
          },
          {
            id: '3',
            type: 'warning',
            title: 'Reminder: Upcoming session tomorrow',
            message: 'Don\'t forget your "UI/UX Design" session with Sarah Miller tomorrow at 10:00 AM.',
            timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
            read: true
          },
          {
            id: '4',
            type: 'completed',
            title: 'Session completed',
            message: 'Your "Web Development Basics" session has been marked as complete. Leave feedback for your partner!',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            read: true
          }
        ];

        await new Promise(resolve => setTimeout(resolve, 500));
        setNotifications(mockNotifications);
        setLoading(false);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
        setLoading(false);
      }
    };

    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      // TODO: Update notification status in Firebase/API
      console.log('Marking notification as read for user:', user?.uid);
      console.log('Notification ID:', notificationId);
      
      // Optimistic update
      setNotifications(prev => 
        prev.map(n => n.id === notificationId ? { ...n, read: true } : n)
      );
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      // TODO: Mark all notifications as read in Firebase/API
      console.log('Marking all notifications as read for user:', user?.uid);
      
      // Optimistic update
      setNotifications(prev => 
        prev.map(n => ({ ...n, read: true }))
      );
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  if (loading) {
    return <NotificationsSkeleton />;
  }

  return (
    <article>
      <header className="flex items-center justify-between mb-6">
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
            className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
            aria-label="Mark all notifications as read"
          >
            Mark all as read
          </button>
        )}
      </header>

      {/* Notifications List */}
      {notifications.length > 0 ? (
        <section className="space-y-4" aria-label="Notifications list">
          {notifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onMarkAsRead={handleMarkAsRead}
            />
          ))}
        </section>
      ) : (
        <EmptyState />
      )}
    </article>
  );
};

// Notification Card Component
interface NotificationCardProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
}

const NotificationCard: React.FC<NotificationCardProps> = ({ notification, onMarkAsRead }) => {
  const { id, type, title, message, timestamp, read } = notification;
  const { bgColor, iconBg, icon } = getNotificationStyles(type);

  return (
    <div 
      className={`${bgColor} rounded-2xl p-6 border ${
        read ? 'border-gray-100' : 'border-indigo-200'
      } ${!read ? 'shadow-sm' : ''} transition-all hover:shadow-md cursor-pointer`}
      onClick={() => !read && onMarkAsRead(id)}
      role="article"
      aria-label={`Notification: ${title}`}
    >
      <div className="flex items-start gap-4">
        <div className={`${iconBg} p-3 rounded-xl flex-shrink-0`} aria-hidden="true">
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
            {!read && (
              <span 
                className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-2"
                aria-label="Unread"
              />
            )}
          </div>
          <p className="text-sm text-gray-700 mb-2">{message}</p>
          <time className="text-xs text-gray-500" dateTime={timestamp}>
            {formatTimeAgo(timestamp)}
          </time>
        </div>
      </div>
    </div>
  );
};

// Empty State Component
const EmptyState: React.FC = () => (
  <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
      <Bell size={32} className="text-gray-400" aria-hidden="true" />
    </div>
    <p className="text-gray-500 text-lg font-medium mb-2">No notifications</p>
    <p className="text-gray-400 text-sm">You're all caught up!</p>
  </div>
);

// Helper Functions
function getNotificationStyles(type: string) {
  switch (type) {
    case 'success':
      return {
        bgColor: 'bg-green-50',
        iconBg: 'bg-green-500',
        icon: <CalendarCheck size={24} className="text-white" />
      };
    case 'info':
      return {
        bgColor: 'bg-indigo-50',
        iconBg: 'bg-indigo-500',
        icon: <Bell size={24} className="text-white" />
      };
    case 'warning':
      return {
        bgColor: 'bg-orange-50',
        iconBg: 'bg-orange-500',
        icon: <Mail size={24} className="text-white" />
      };
    case 'completed':
      return {
        bgColor: 'bg-gray-50',
        iconBg: 'bg-gray-500',
        icon: <TrendingUp size={24} className="text-white" />
      };
    default:
      return {
        bgColor: 'bg-gray-50',
        iconBg: 'bg-gray-500',
        icon: <Bell size={24} className="text-white" />
      };
  }
}

function formatTimeAgo(timestamp: string): string {
  const now = new Date();
  const past = new Date(timestamp);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  return past.toLocaleDateString();
}

function NotificationsSkeleton(): React.ReactElement {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading notifications">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="h-8 bg-gray-200 rounded w-32"></div>
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
        ))}
      </div>
    </div>
  );
}

export default NotificationsClient;
