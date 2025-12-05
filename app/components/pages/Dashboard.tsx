// ============================================
// FILE 1: app/pages/Dashboard.tsx (REPLACE EXISTING)
// ============================================
'use client';

import React, { useState, useEffect } from 'react';
import { BookOpen, CalendarCheck, TrendingUp } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';
import { StatCard } from '../../components/molecules/StatCard';
import { Card } from '../../components/ui/card';

export interface DashboardStats {
  skillsShared: number;
  skillsLearned: number;
  activeSwaps: number;
  skillsSharedChange: number;
  skillsLearnedChange: number;
  pendingSwaps: number;
}

export interface RecentActivity {
  id: string;
  type: 'skill_shared' | 'skill_learned' | 'swap_confirmed' | 'message';
  message: string;
  timestamp: string;
}

export interface LocalDashboardData {
  stats: DashboardStats;
  recentActivity: RecentActivity[];
}


const Dashboard: React.FC = () => {
  const { user } = useAuthContext();
  const [data, setData] = useState<LocalDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const userName = user?.displayName?.split(' ')[0] || 
                   user?.email?.split('@')[0] || 
                   'User';

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // For now, use mock data
      // TODO: Replace with actual API call when backend is ready
      const mockData: LocalDashboardData = {
        stats: {
          skillsShared: 12,
          skillsLearned: 8,
          activeSwaps: 5,
          skillsSharedChange: 3,
          skillsLearnedChange: 2,
          pendingSwaps: 2,
        },
        recentActivity: [
          {
            id: '1',
            type: 'skill_shared',
            message: 'You shared "Web Development Basics"',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
          },
          {
            id: '2',
            type: 'swap_confirmed',
            message: 'Swap confirmed with Sarah for "Guitar Lessons"',
            timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          },
          {
            id: '3',
            type: 'skill_learned',
            message: 'You completed "Photography Basics"',
            timestamp: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
          },
        ],
      };

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setData(mockData);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchDashboardData();
    }
  }, [user]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(() => {
      // Silently refresh data in background
      fetchDashboardData();
    }, 30000);

    return () => clearInterval(interval);
  }, [user]);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const stats = data?.stats || {
    skillsShared: 0,
    skillsLearned: 0,
    activeSwaps: 0,
    skillsSharedChange: 0,
    skillsLearnedChange: 0,
    pendingSwaps: 0,
  };

  const recentActivity = data?.recentActivity || [];

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
          Welcome back, {userName}! 👋
        </h1>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        <StatCard
          title="Skills Shared"
          value={stats.skillsShared}
          subtitle={`${stats.skillsSharedChange >= 0 ? '+' : ''}${stats.skillsSharedChange} this month ${stats.skillsSharedChange >= 0 ? '↑' : '↓'}`}
          icon={<BookOpen size={24} />}
          bgColor="bg-indigo-600"
          iconBgColor="bg-indigo-500"
        />
        <StatCard
          title="Skills Learned"
          value={stats.skillsLearned}
          subtitle={`${stats.skillsLearnedChange >= 0 ? '+' : ''}${stats.skillsLearnedChange} this month ${stats.skillsLearnedChange >= 0 ? '↑' : '↓'}`}
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
              <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          }
          bgColor="bg-orange-500"
          iconBgColor="bg-orange-400"
        />
        <StatCard
          title="Active Swaps"
          value={stats.activeSwaps}
          subtitle={`${stats.pendingSwaps} pending`}
          icon={<CalendarCheck size={24} />}
          bgColor="bg-green-500"
          iconBgColor="bg-green-400"
        />
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        {recentActivity.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No recent activity yet. Start swapping skills!</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {recentActivity.map((activity) => (
              <Card key={activity.id} hover className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`${getActivityIconBg(activity.type)} p-3 rounded-xl flex-shrink-0`}>
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-900 font-medium text-sm">{activity.message}</p>
                    <p className="text-gray-500 text-xs mt-1">{formatTimeAgo(activity.timestamp)}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

// Helper functions
function getActivityIconBg(type: string): string {
  switch (type) {
    case 'skill_shared':
      return 'bg-indigo-100';
    case 'skill_learned':
      return 'bg-orange-100';
    case 'swap_confirmed':
      return 'bg-green-100';
    case 'message':
      return 'bg-blue-100';
    default:
      return 'bg-gray-100';
  }
}

function getActivityIcon(type: string): React.ReactElement {
  switch (type) {
    case 'skill_shared':
      return <BookOpen size={20} className="text-indigo-600" />;
    case 'skill_learned':
      return <TrendingUp size={20} className="text-orange-600" />;
    case 'swap_confirmed':
      return <CalendarCheck size={20} className="text-green-600" />;
    default:
      return <BookOpen size={20} className="text-gray-600" />;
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

// Loading skeleton
function DashboardSkeleton(): React.ReactElement {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
      <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
      <div className="space-y-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;