// app/components/molecules/SkillDetailItem.tsx
import React from 'react';
import { MapPin, Clock, ArrowLeftRight } from 'lucide-react';

export interface SkillDetailItemProps {
  icon: 'location' | 'time' | 'exchange';
  label?: string;
  value: string;
}

export const SkillDetailItem: React.FC<SkillDetailItemProps> = ({
  icon,
  label,
  value
}) => {
  const icons = {
    location: <MapPin size={14} className="text-gray-400 flex-shrink-0 sm:w-4 sm:h-4" />,
    time: <Clock size={14} className="text-gray-400 flex-shrink-0 sm:w-4 sm:h-4" />,
    exchange: <ArrowLeftRight size={14} className="text-gray-400 flex-shrink-0 sm:w-4 sm:h-4" />
  };

  return (
    <div className="flex items-start gap-2">
      {icons[icon]}
      <div className="min-w-0 flex-1">
        {label && <p className="text-xs text-gray-500">{label}</p>}
        <p className="text-xs sm:text-sm font-medium text-gray-900 break-words">{value}</p>
      </div>
    </div>
  );
};
