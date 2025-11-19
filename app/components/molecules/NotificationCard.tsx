// app/components/molecules/NotificationCard.tsx
import React from 'react';
import type { Notification } from '@/lib/interfaces';
import { CalendarCheck, Bell, Mail, TrendingUp } from 'lucide-react';

export interface NotificationCardProps {
  notification: Notification;
  onClick: () => void;
}

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onClick
}) => {
  const iconMap = {
    success: <CalendarCheck size={24} className="text-white" />,
    info: <Bell size={24} className="text-white" />,
    warning: <Mail size={24} className="text-white" />,
    completed: <TrendingUp size={24} className="text-white" />
  };

  const colorMap = {
    success: { bg: 'bg-green-50', iconBg: 'bg-green-500', border: 'border-green-200' },
    info: { bg: 'bg-indigo-50', iconBg: 'bg-indigo-500', border: 'border-indigo-200' },
    warning: { bg: 'bg-orange-50', iconBg: 'bg-orange-500', border: 'border-orange-200' },
    completed: { bg: 'bg-gray-50', iconBg: 'bg-gray-500', border: 'border-gray-200' }
  };

  const colors = colorMap[notification.type];

  return (
    <div 
      className={`${colors.bg} rounded-2xl p-6 border ${
        notification.read ? 'border-gray-100' : colors.border
      } ${!notification.read ? 'shadow-sm' : ''} transition-all hover:shadow-md cursor-pointer`}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className={`${colors.iconBg} p-3 rounded-xl flex-shrink-0`}>
          {iconMap[notification.type]}
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold text-gray-900 mb-1">{notification.title}</h3>
            {!notification.read && (
              <span className="w-2 h-2 bg-indigo-600 rounded-full flex-shrink-0 mt-2"></span>
            )}
          </div>
          <p className="text-sm text-gray-700 mb-2">{notification.message}</p>
          <p className="text-xs text-gray-500">
            {new Date(notification.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};