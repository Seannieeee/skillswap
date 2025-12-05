// ============================================
// FILE 3: app/components/skeletons/DashboardSkeleton.tsx
// ============================================
import React from 'react';

export function DashboardSkeleton(): React.ReactElement {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading dashboard">
      <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
        ))}
      </div>
      <div className="space-y-8">
        <div className="h-64 bg-gray-200 rounded-lg"></div>
        <div className="h-64 bg-gray-200 rounded-lg"></div>
      </div>
    </div>
  );
}