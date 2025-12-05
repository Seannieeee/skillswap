// ============================================
// FILE 4: lib/interfaces/notification.ts
// ============================================
export interface Notification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'completed';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  metadata?: {
    userId?: string;
    skillId?: string;
    swapId?: string;
  };
}

export interface NotificationsData {
  notifications: Notification[];
  unreadCount: number;
}