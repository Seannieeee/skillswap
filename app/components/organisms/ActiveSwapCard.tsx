// app/components/organisms/ActiveSwapCard.tsx
import React from 'react';
import { Calendar, MapPin, MessageSquare } from 'lucide-react';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Avatar } from '../ui/avatar';
import type { ActiveSwapWithDetails } from '@/lib/interfaces';

export interface ActiveSwapCardProps {
  swap: ActiveSwapWithDetails;
  onMessage: (partnerId: string) => void;
}

export const ActiveSwapCard: React.FC<ActiveSwapCardProps> = ({ swap, onMessage }) => {

  // Safe initials function
  const getInitials = (name?: string) => {
    if (!name || typeof name !== 'string') return 'U';
    return name
      .split(' ')
      .filter(Boolean)
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  const avatarSrc: string | undefined = swap.partner.photoURL ?? undefined;
  const partnerName = swap.partner.displayName ?? 'Unknown User';

  return (
    <Card className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <Avatar
            src={avatarSrc}
            alt={partnerName}
            fallback={getInitials(partnerName)}
            size="lg"
          />

          <div className="min-w-0 flex-1">
            <p className="font-bold text-gray-900 text-sm sm:text-base truncate">
              {partnerName}
            </p>
            <Badge variant="success">✓ Active Swap</Badge>
          </div>
        </div>
      </div>

      {/* Exchange Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4">
        <div className="bg-indigo-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
          <p className="text-xs text-gray-600 mb-1">You're Learning</p>
          <p className="font-bold text-indigo-700 text-sm sm:text-base">{swap.skillLearning}</p>
        </div>

        <div className="bg-orange-50 rounded-lg sm:rounded-xl p-3 sm:p-4">
          <p className="text-xs text-gray-600 mb-1">You're Teaching</p>
          <p className="font-bold text-orange-700 text-sm sm:text-base">{swap.skillTeaching}</p>
        </div>
      </div>

      {/* Meeting Info */}
      <div className="bg-gray-50 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-4 space-y-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <Calendar size={16} className="text-gray-400 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-500">Scheduled Session</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900 break-words">
              {swap.scheduledTime}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <MapPin size={16} className="text-gray-400 flex-shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-500">Mode</p>
            <p className="text-xs sm:text-sm font-semibold text-gray-900">
              {swap.mode}
              {swap.location ? ` • ${swap.location}` : ''}
            </p>
          </div>
        </div>
      </div>

      {/* Message Button */}
      <Button
        variant="primary"
        className="w-full"
        icon={<MessageSquare size={16} />}
        onClick={() => onMessage(swap.partnerId)}
      >
        Message
      </Button>
    </Card>
  );
};
