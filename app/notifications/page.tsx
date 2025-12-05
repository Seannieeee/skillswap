// ============================================
// FILE 1: app/notifications/page.tsx (SSR + SEO)
// ============================================
import { Metadata } from 'next';
import { Suspense } from 'react';
import NotificationsClient from './NotificationsClient';
import { NotificationsSkeleton } from '@/app/components/skeletons/NotificationsSkeleton';

// SEO Metadata
export const metadata: Metadata = {
  title: 'Notifications | SkillSwap - Stay Updated',
  description: 'View your skill swap notifications, session reminders, and messages. Stay connected with your learning community.',
  keywords: ['notifications', 'alerts', 'messages', 'skill swap updates'],
  openGraph: {
    title: 'Notifications | SkillSwap',
    description: 'Stay updated with your skill swaps and messages',
    type: 'website',
  },
  robots: {
    index: false, // Don't index notification pages (private)
    follow: true,
  },
};

// Server Component with SSR
export default async function NotificationsPage() {
  return (
    <main className="min-h-screen" role="main" aria-label="Notifications">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Suspense fallback={<NotificationsSkeleton />}>
          <NotificationsClient />
        </Suspense>
      </div>
    </main>
  );
}