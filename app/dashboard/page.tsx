// ============================================
// FILE 1: app/dashboard/page.tsx
// ============================================
import { Metadata } from 'next';
import { Suspense } from 'react';
import DashboardClient from './DashboardClient';
import { DashboardSkeleton } from '@/app/components/skeletons/DashboardSkeleton';

export const metadata: Metadata = {
  title: 'Dashboard | SkillSwap - Track Your Skills & Swaps',
  description: 'View your skill sharing statistics, recent activity, and manage your active skill swaps.',
  keywords: ['dashboard', 'skill tracking', 'learning progress', 'skill swap'],
};

export default async function DashboardPage() {
  return (
    <main className="min-h-screen" role="main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<DashboardSkeleton />}>
          <DashboardClient />
        </Suspense>
      </div>
    </main>
  );
}