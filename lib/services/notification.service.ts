// ============================================
// FILE 5: lib/services/notification-service.ts
// ============================================
import { apiService } from './api.service';
import type { Notification, NotificationsData } from '../interfaces/notification';

class NotificationService {
  /**
   * Get user notifications with ISR
   */
  async getNotifications(): Promise<NotificationsData> {
    const response = await apiService.get<NotificationsData>('/notifications');
    
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch notifications');
    }

    return response.data;
  }

  /**
   * Mark notification as read
   */
  async markAsRead(notificationId: string): Promise<void> {
    await apiService.post(`/notifications/${notificationId}/read`, {});
  }

  /**
   * Mark all notifications as read
   */
  async markAllAsRead(): Promise<void> {
    await apiService.post('/notifications/read-all', {});
  }

  /**
   * Delete notification
   */
  async deleteNotification(notificationId: string): Promise<void> {
    await apiService.delete(`/notifications/${notificationId}`);
  }
}

export const notificationService = new NotificationService();
