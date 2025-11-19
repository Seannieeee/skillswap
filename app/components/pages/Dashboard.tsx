"use client";

import React from 'react';
import { BookOpen, CalendarCheck } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';
import { StatCard } from '../../components/molecules/StatCard';
import { Card } from '../../components/ui/card';

const Dashboard = () => {
  const { user } = useAuthContext();
  
  const userName = user?.displayName?.split(' ')[0] || 
                   user?.email?.split('@')[0] || 
                   'User';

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
          value={12}
          subtitle="+3 this month ↑"
          icon={<BookOpen size={24} />}
          bgColor="bg-indigo-600"
          iconBgColor="bg-indigo-500"
        />
        <StatCard
          title="Skills Learned"
          value={8}
          subtitle="+2 this month ↑"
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
          value={5}
          subtitle="2 pending"
          icon={<CalendarCheck size={24} />}
          bgColor="bg-green-500"
          iconBgColor="bg-green-400"
        />
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <Card hover className="p-4">
            <div className="flex items-start gap-4">
              <div className="bg-indigo-100 p-3 rounded-xl flex-shrink-0">
                <BookOpen size={20} className="text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-medium text-sm">You shared "Web Development Basics"</p>
                <p className="text-gray-500 text-xs mt-1">2 hours ago</p>
              </div>
            </div>
          </Card>

          <Card hover className="p-4">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
                <CalendarCheck size={20} className="text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-900 font-medium text-sm">Swap confirmed with Sarah for "Guitar Lessons"</p>
                <p className="text-gray-500 text-xs mt-1">1 day ago</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Dashboard;