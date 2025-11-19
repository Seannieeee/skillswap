import React, { useState } from 'react';
import { User, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Avatar } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { SkillDetailItem } from '../molecules/SkillDetailItem';
import type { SwapRequestWithDetails } from '@/lib/interfaces';

export interface SwapRequestCardProps {
  request: SwapRequestWithDetails;
  type: 'received' | 'sent';
  onAccept?: (requestId: string) => void;
  onDecline?: (requestId: string) => void;
}

export const SwapRequestCard: React.FC<SwapRequestCardProps> = ({
  request,
  type,
  onAccept,
  onDecline
}) => {
  const [localStatus, setLocalStatus] = useState(request.status);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleAccept = () => {
    if (onAccept) {
      onAccept(request.id);
      setLocalStatus('accepted');
      setShowConfirmation(true);
      setTimeout(() => setShowConfirmation(false), 5000);
    }
  };

  const handleDecline = () => {
    if (onDecline) {
      onDecline(request.id);
      setLocalStatus('declined');
    }
  };

  // pick partner based on request type
  const partner = type === 'received' ? request.requester : request.recipient;
  const partnerName = partner.displayName ?? "Unknown User";

  // Safe initials generator
  const getInitials = (name?: string) => {
    if (!name) return "U";
    return name
      .split(" ")
      .filter(Boolean)
      .map(n => n[0])
      .join("")
      .toUpperCase();
  };

  const avatarSrc: string | undefined = partner.photoURL ?? undefined;

  return (
    <Card className="p-4 sm:p-6">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-4 gap-3">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
          <Avatar
            src={avatarSrc}
            alt={partnerName}
            fallback={getInitials(partnerName)}
            size="md"
          />

          <div className="min-w-0 flex-1">
            <p className="font-bold text-gray-900 text-sm sm:text-base truncate">
              {partnerName}
            </p>
            <p className="text-xs text-gray-500">
              {new Date(request.createdAt).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Status Badge */}
        <Badge 
          variant={
            localStatus === 'pending' ? 'warning' :
            localStatus === 'accepted' ? 'success' :
            'danger'
          }
        >
          {localStatus === 'pending' ? '⏳ Pending' :
           localStatus === 'accepted' ? '✓ Accepted' :
           '✗ Declined'}
        </Badge>
      </div>

      {/* Skill Info */}
      <div className="bg-indigo-50 rounded-lg sm:rounded-xl p-3 sm:p-4 mb-3 sm:mb-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-indigo-600 p-1 sm:p-1.5 rounded-lg">
            <User size={12} className="text-white" />
          </div>
          <p className="text-xs sm:text-sm font-semibold text-gray-900">Skill Requested:</p>
        </div>
        <p className="text-sm sm:text-base font-bold text-indigo-700">{request.skill.title}</p>
      </div>

      {/* Message */}
      <div className="mb-3 sm:mb-4">
        <p className="text-xs sm:text-sm font-semibold text-gray-700 mb-2">Message:</p>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-xs sm:text-sm text-gray-700 italic">"{request.message}"</p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 gap-3 mb-3 sm:mb-4">
        <SkillDetailItem 
          icon="time" 
          label="Preferred Time" 
          value={request.preferredTime ?? "Not specified"}
        />
        <SkillDetailItem 
          icon="location" 
          label="Mode" 
          value={
            request.mode
              ? `${request.mode}${request.location ? ` • ${request.location}` : ''}`
              : "Not specified"
          }
        />
      </div>

      {/* Offer */}
      {request.offerSkill && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-3 sm:mb-4">
          <p className="text-xs font-semibold text-orange-700 mb-1">
            {type === 'received' ? 'Their Offer:' : 'Your Offer:'}
          </p>
          <p className="text-xs sm:text-sm text-gray-700">{request.offerSkill}</p>
        </div>
      )}

      {/* Accept / Decline */}
      {type === 'received' && localStatus === 'pending' && (
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="primary"
            className="flex-1"
            icon={<CheckCircle size={16} />}
            onClick={handleAccept}
          >
            Accept
          </Button>

          <Button
            variant="outline"
            className="flex-1 text-red-600 border-red-200 hover:bg-red-50"
            icon={<XCircle size={16} />}
            onClick={handleDecline}
          >
            Decline
          </Button>
        </div>
      )}

      {/* Confirmation */}
      {showConfirmation && (
        <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-3 sm:p-4 flex items-start gap-2 sm:gap-3">
          <div className="bg-green-500 p-1 rounded-full flex-shrink-0 mt-0.5">
            <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs sm:text-sm text-green-800 font-semibold">Swap Confirmed! 🎉</p>
            <p className="text-xs text-green-700 mt-1">
              Both parties will receive notifications with meeting details.
            </p>
          </div>
        </div>
      )}

    </Card>
  );
};
