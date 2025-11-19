// app/components/molecules/ConversationListItem.tsx
import React from 'react';
import { Avatar } from '../ui/avatar';
import type { Conversation, UserProfile } from '@/lib/interfaces';

export interface ConversationListItemProps {
  conversation: Conversation;
  participant: UserProfile;
  isSelected: boolean;
  onClick: () => void;
}

export const ConversationListItem: React.FC<ConversationListItemProps> = ({
  conversation,
  participant,
  isSelected,
  onClick
}) => {
  // Updated getInitials to safely handle null/undefined
  const getInitials = (name?: string | null) => {
    if (!name || name.trim().length === 0) return "?";
    return name
      .split(" ")
      .map(n => n[0])
      .join("")
      .toUpperCase();
  };

  return (
    <button
      onClick={onClick}
      className={`w-full p-3 lg:p-4 flex items-start gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100 ${
        isSelected ? 'bg-indigo-50' : ''
      }`}
    >
      <Avatar
        src={participant.photoURL || undefined}
        fallback={getInitials(participant.displayName)}
        size="lg"
        online={true}
      />

      <div className="flex-1 min-w-0 text-left">
        <div className="flex items-center justify-between mb-1">
          <h3 className="font-semibold text-gray-900 text-sm truncate">
            {participant.displayName ?? "Unknown User"}
          </h3>

          <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
            {conversation.lastMessageTime}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-600 truncate">
            {conversation.lastMessage}
          </p>

          {conversation.unreadCount > 0 && (
            <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0 ml-2">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};
