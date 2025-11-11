"use client";

import React from 'react';
import { BookOpen, CalendarCheck } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

const Dashboard = () => {
  const { user } = useAuthContext();
  
  // Get user's first name from display name, or use email, or default to 'User'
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
        <div className="bg-indigo-600 rounded-2xl p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium opacity-90">Skills Shared</h3>
            <div className="bg-indigo-500 p-2 rounded-lg">
              <BookOpen size={24} />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">12</p>
            <p className="text-sm opacity-90">+3 this month ↑</p>
          </div>
        </div>

        <div className="bg-orange-500 rounded-2xl p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium opacity-90">Skills Learned</h3>
            <div className="bg-orange-400 p-2 rounded-lg">
              <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">8</p>
            <p className="text-sm opacity-90">+2 this month ↑</p>
          </div>
        </div>

        <div className="bg-green-500 rounded-2xl p-6 text-white">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-sm font-medium opacity-90">Active Swaps</h3>
            <div className="bg-green-400 p-2 rounded-lg">
              <CalendarCheck size={24} />
            </div>
          </div>
          <div className="space-y-1">
            <p className="text-3xl font-bold">5</p>
            <p className="text-sm opacity-90">2 pending</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-indigo-100 p-3 rounded-xl flex-shrink-0">
              <BookOpen size={20} className="text-indigo-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 font-medium text-sm">You shared "Web Development Basics"</p>
              <p className="text-gray-500 text-xs mt-1">2 hours ago</p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:shadow-md transition-shadow">
            <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
              <CalendarCheck size={20} className="text-green-600" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-900 font-medium text-sm">Swap confirmed with Sarah for "Guitar Lessons"</p>
              <p className="text-gray-500 text-xs mt-1">1 day ago</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;