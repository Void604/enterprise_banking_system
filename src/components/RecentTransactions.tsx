import React from 'react';
import { ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';
import { Transaction } from '../context/BankingContext';
import { formatCurrency } from '../utils/currency';

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return { icon: ArrowDownLeft, color: 'text-green-600', bg: 'bg-green-100' };
      case 'withdrawal':
        return { icon: ArrowUpRight, color: 'text-red-600', bg: 'bg-red-100' };
      case 'transfer':
        return { icon: ArrowRightLeft, color: 'text-blue-600', bg: 'bg-blue-100' };
      default:
        return { icon: ArrowRightLeft, color: 'text-slate-600', bg: 'bg-slate-100' };
    }
  };

  const formatAmount = (amount: number, type: string) => {
    const prefix = type === 'deposit' ? '+' : type === 'withdrawal' ? '-' : '';
    return `${prefix}${formatCurrency(Math.abs(amount)).replace('₹', '₹')}`;
  };

  const formatTime = (timestamp: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(timestamp);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-900">Recent Activity</h3>
        <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {transactions.map((transaction, index) => {
          const iconConfig = getTransactionIcon(transaction.type);
          return (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors duration-200 cursor-pointer group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center space-x-4">
                <div className={`${iconConfig.bg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-200`}>
                  <iconConfig.icon className={`h-5 w-5 ${iconConfig.color}`} />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 mb-1">{transaction.description}</p>
                  <p className="text-sm text-slate-500">{formatTime(transaction.timestamp)}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold mb-1 ${
                  transaction.type === 'deposit' ? 'text-green-600' :
                  transaction.type === 'withdrawal' ? 'text-red-600' : 'text-blue-600'
                }`}>
                  {formatAmount(transaction.amount, transaction.type)}
                </p>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${
                    transaction.status === 'completed' ? 'bg-green-400' :
                    transaction.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                  } animate-pulse`}></div>
                  <span className={`text-xs font-medium capitalize ${
                    transaction.status === 'completed' ? 'text-green-600' :
                    transaction.status === 'pending' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}