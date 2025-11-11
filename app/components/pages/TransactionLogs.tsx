"use client";

import React from 'react';
import { Filter, Download } from 'lucide-react';
import { useAuthContext } from '@/lib/context/AuthContext';

const TransactionLogs = () => {
  const { user } = useAuthContext();

  // TODO: Fetch actual transactions from Firebase using user.uid
  const transactions = [
    {
      id: 1,
      skillName: 'React Development',
      type: 'Learned',
      typeColor: 'bg-indigo-100 text-indigo-700',
      partner: 'John Doe',
      date: 'Oct 30, 2025',
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 2,
      skillName: 'Guitar Lessons',
      type: 'Shared',
      typeColor: 'bg-orange-100 text-orange-700',
      partner: 'Sarah Miller',
      date: 'Oct 28, 2025',
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 3,
      skillName: 'UI/UX Design',
      type: 'Learned',
      typeColor: 'bg-indigo-100 text-indigo-700',
      partner: 'Alex Kim',
      date: 'Oct 31, 2025',
      status: 'Scheduled',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
    {
      id: 4,
      skillName: 'Web Development Basics',
      type: 'Shared',
      typeColor: 'bg-orange-100 text-orange-700',
      partner: 'Mike Johnson',
      date: 'Oct 26, 2025',
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: 5,
      skillName: 'Photography Basics',
      type: 'Learned',
      typeColor: 'bg-indigo-100 text-indigo-700',
      partner: 'Emma Davis',
      date: 'Oct 25, 2025',
      status: 'Completed',
      statusColor: 'bg-green-100 text-green-700'
    }
  ];

  const handleExport = () => {
    // TODO: Export user's transaction data
    console.log('Exporting transactions for user:', user?.uid);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Transaction & Log Records 📊</h1>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
            <Filter size={18} />
            <span className="text-sm font-medium">Filter</span>
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
          >
            <Download size={18} />
            <span className="text-sm font-medium">Export</span>
          </button>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-50">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-bold text-gray-900">Skill Name</th>
              <th className="text-left px-6 py-4 text-sm font-bold text-gray-900">Type</th>
              <th className="text-left px-6 py-4 text-sm font-bold text-gray-900">Partner</th>
              <th className="text-left px-6 py-4 text-sm font-bold text-gray-900">Date</th>
              <th className="text-left px-6 py-4 text-sm font-bold text-gray-900">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transactions.map((trans) => (
              <tr key={trans.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm text-gray-900">{trans.skillName}</td>
                <td className="px-6 py-4">
                  <span className={`${trans.typeColor} text-xs font-semibold px-3 py-1 rounded-full`}>
                    {trans.type}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">{trans.partner}</td>
                <td className="px-6 py-4 text-sm text-gray-900">{trans.date}</td>
                <td className="px-6 py-4">
                  <span className={`${trans.statusColor} text-xs font-semibold px-3 py-1 rounded-full`}>
                    {trans.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {transactions.map((trans) => (
          <div key={trans.id} className="bg-white rounded-2xl border border-gray-100 p-4">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-gray-900">{trans.skillName}</h3>
              <span className={`${trans.statusColor} text-xs font-semibold px-3 py-1 rounded-full`}>
                {trans.status}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Type:</span>
                <span className={`${trans.typeColor} text-xs font-semibold px-3 py-1 rounded-full`}>
                  {trans.type}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Partner:</span>
                <span className="text-gray-900 font-medium">{trans.partner}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Date:</span>
                <span className="text-gray-900 font-medium">{trans.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {transactions.length === 0 && (
        <div className="text-center py-12 bg-white rounded-2xl border border-gray-100">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Filter size={32} className="text-gray-400" />
          </div>
          <p className="text-gray-500 text-lg font-medium mb-2">No transactions yet</p>
          <p className="text-gray-400 text-sm">Your skill exchange history will appear here</p>
        </div>
      )}
    </div>
  );
};

export default TransactionLogs;