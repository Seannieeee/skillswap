// app/components/molecules/TransactionRow.tsx
import React from 'react';
import type { Transaction, UserProfile } from '@/lib/interfaces';
import { Badge } from '../ui/badge';

export interface TransactionRowProps {
  transaction: Transaction;
  partner: UserProfile;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  partner
}) => {
  const typeVariant = transaction.type === 'Learned' ? 'primary' : 'secondary';
  const statusVariant = 
    transaction.status === 'Completed' ? 'success' : 
    transaction.status === 'Scheduled' ? 'warning' : 
    'danger';

  return (
    <>
      {/* Desktop Row */}
      <tr className="hidden md:table-row hover:bg-gray-50 transition-colors">
        <td className="px-6 py-4 text-sm text-gray-900">{transaction.skillName}</td>
        <td className="px-6 py-4">
          <Badge variant={typeVariant}>{transaction.type}</Badge>
        </td>
        <td className="px-6 py-4 text-sm text-gray-900">{partner.displayName}</td>
        <td className="px-6 py-4 text-sm text-gray-900">{transaction.date}</td>
        <td className="px-6 py-4">
          <Badge variant={statusVariant}>{transaction.status}</Badge>
        </td>
      </tr>

      {/* Mobile Card */}
      <div className="md:hidden bg-white rounded-2xl border border-gray-100 p-4">
        <div className="flex justify-between items-start mb-3">
          <h3 className="font-bold text-gray-900">{transaction.skillName}</h3>
          <Badge variant={statusVariant} size="sm">{transaction.status}</Badge>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Type:</span>
            <Badge variant={typeVariant} size="sm">{transaction.type}</Badge>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Partner:</span>
            <span className="text-gray-900 font-medium">{partner.displayName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Date:</span>
            <span className="text-gray-900 font-medium">{transaction.date}</span>
          </div>
        </div>
      </div>
    </>
  );
};