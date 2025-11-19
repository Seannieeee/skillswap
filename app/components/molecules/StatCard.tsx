// app/components/molecules/StatCard.tsx
import React from 'react';

export interface StatCardProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ReactNode;
  bgColor: string;
  iconBgColor: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  bgColor,
  iconBgColor
}) => {
  return (
    <div className={`${bgColor} rounded-2xl p-6 text-white`}>
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium opacity-90">{title}</h3>
        <div className={`${iconBgColor} p-2 rounded-lg`}>
          {icon}
        </div>
      </div>
      <div className="space-y-1">
        <p className="text-3xl font-bold">{value}</p>
        <p className="text-sm opacity-90">{subtitle}</p>
      </div>
    </div>
  );
};