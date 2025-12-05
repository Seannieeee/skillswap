// ============================================
// FILE 3: app/components/skeletons/NotificationsSkeleton.tsx
// ============================================
import React from 'react';

export function NotificationsSkeleton(): React.ReactElement {
  return (
    <div className="animate-pulse" role="status" aria-label="Loading notifications">
      <div className="flex justify-between items-center mb-6">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <div className="h-8 bg-gray-200 rounded w-32"></div>
      </div>
      <div className="space-y-4">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-2xl"></div>
        ))}
      </div>
    </div>
  );
}
