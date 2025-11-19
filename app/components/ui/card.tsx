// app/components/ui/card.tsx
import React from 'react';

export interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false
}) => {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 ${
      hover ? 'hover:shadow-lg transition-shadow' : ''
    } ${className}`}>
      {children}
    </div>
  );
};