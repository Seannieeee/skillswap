// app/components/molecules/MessageBubble.tsx
import React from 'react';
import type { Message } from '@/lib/interfaces';

export interface MessageBubbleProps {
  message: Message;
  isSent: boolean;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  message,
  isSent
}) => {
  return (
    <div className={`flex ${isSent ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] sm:max-w-[70%] ${isSent ? 'order-2' : 'order-1'}`}>
        <div
          className={`rounded-2xl px-3 py-2 lg:px-4 lg:py-2.5 ${
            isSent
              ? 'bg-gradient-to-r from-indigo-600 to-indigo-500 text-white'
              : 'bg-gray-100 text-gray-900'
          }`}
        >
          <p className="text-sm break-words">{message.text}</p>
        </div>
        <p className={`text-xs text-gray-500 mt-1 ${isSent ? 'text-right' : 'text-left'}`}>
          {new Date(message.createdAt).toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};