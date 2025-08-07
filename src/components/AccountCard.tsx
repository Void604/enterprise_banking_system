import React from 'react';
import { MoreVertical, Eye, EyeOff } from 'lucide-react';
import { Account } from '../context/BankingContext';
import { formatCurrency } from '../utils/currency';

interface AccountCardProps {
  account: Account;
}

export default function AccountCard({ account }: AccountCardProps) {
  const [showBalance, setShowBalance] = React.useState(true);

  const getAccountIcon = (type: string) => {
    switch (type) {
      case 'checking':
        return '💳';
      case 'savings':
        return '🏦';
      case 'credit':
        return '💰';
      default:
        return '💳';
    }
  };

  const getAccountColor = (type: string) => {
    switch (type) {
      case 'checking':
        return 'from-blue-500 to-blue-600';
      case 'savings':
        return 'from-green-500 to-emerald-600';
      case 'credit':
        return 'from-purple-500 to-pink-600';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  const formatBalance = (balance: number) => {
    return formatCurrency(balance);
  };

  return (
    <div className={`bg-gradient-to-r ${getAccountColor(account.type)} rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <div className="w-full h-full bg-white rounded-full transform translate-x-16 -translate-y-16"></div>
      </div>
      <div className="absolute bottom-0 left-0 w-24 h-24 opacity-10">
        <div className="w-full h-full bg-white rounded-full transform -translate-x-12 translate-y-12"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">{getAccountIcon(account.type)}</span>
            <div>
              <h3 className="font-bold text-lg capitalize">{account.type} Account</h3>
              <p className="text-white/80 text-sm">{account.accountNumber}</p>
            </div>
          </div>
          <button className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200">
            <MoreVertical className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-white/80 text-sm mb-1">Available Balance</p>
            <div className="flex items-center space-x-3">
              <p className="text-3xl font-bold">
                {showBalance ? formatBalance(account.balance) : '••••••'}
              </p>
              <button
                onClick={() => setShowBalance(!showBalance)}
                className="p-1 hover:bg-white/20 rounded-lg transition-colors duration-200"
              >
                {showBalance ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`w-2 h-2 rounded-full ${account.isActive ? 'bg-green-300' : 'bg-red-300'} animate-pulse`}></div>
            <span className="text-white/80 text-sm">{account.isActive ? 'Active' : 'Inactive'}</span>
          </div>
          <button className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 backdrop-blur-sm">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}