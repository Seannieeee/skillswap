// ============================================
// FILE 4: lib/services/dashboard-service.ts (Fixed revalidateTag)
// ============================================
import { apiService } from './api.service';
import type { DashboardData } from '../interfaces';

class DashboardService {
  private readonly CACHE_DURATION = 60;

  async getDashboardDataSSR(authToken: string): Promise<DashboardData> {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard`, {
      headers: {
        'Authorization': `Bearer ${authToken}`,
        'Content-Type': 'application/json',
      },
      next: { 
        revalidate: this.CACHE_DURATION,
        tags: ['dashboard']
      }
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dashboard data');
    }

    return response.json();
  }

  async getDashboardDataClient(): Promise<DashboardData> {
    const response = await apiService.get<DashboardData>('/dashboard');
    
    if (!response.success || !response.data) {
      throw new Error(response.error || 'Failed to fetch dashboard data');
    }

    return response.data;
  }

  async refreshStat(statType: 'skills' | 'swaps' | 'activity'): Promise<void> {
    await apiService.post('/dashboard/refresh', { statType });
  }
}

export const dashboardService = new DashboardService();