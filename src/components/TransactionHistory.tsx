import React, { useState, useMemo } from 'react';
import { Search, Filter, Download, Calendar, ArrowUpRight, ArrowDownLeft, ArrowRightLeft } from 'lucide-react';
import { useBanking, Transaction } from '../context/BankingContext';
import { formatCurrency } from '../utils/currency';

export default function TransactionHistory() {
  const { state } = useBanking();
  const { transactions, accounts } = state;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'deposit' | 'withdrawal' | 'transfer'>('all');
  const [filterAccount, setFilterAccount] = useState('all');
  const [dateRange, setDateRange] = useState('all');

  const filteredTransactions = useMemo(() => {
    let filtered = [...transactions];

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(transaction =>
        transaction.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by type
    if (filterType !== 'all') {
      filtered = filtered.filter(transaction => transaction.type === filterType);
    }

    // Filter by account
    if (filterAccount !== 'all') {
      filtered = filtered.filter(transaction => 
        transaction.accountId === filterAccount || transaction.targetAccountId === filterAccount
      );
    }

    // Filter by date range
    if (dateRange !== 'all') {
      const now = new Date();
      const dateThreshold = new Date();
      
      switch (dateRange) {
        case 'today':
          dateThreshold.setHours(0, 0, 0, 0);
          break;
        case 'week':
          dateThreshold.setDate(now.getDate() - 7);
          break;
        case 'month':
          dateThreshold.setMonth(now.getMonth() - 1);
          break;
        case 'year':
          dateThreshold.setFullYear(now.getFullYear() - 1);
          break;
      }
      
      filtered = filtered.filter(transaction => 
        new Date(transaction.timestamp) >= dateThreshold
      );
    }

    return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [transactions, searchTerm, filterType, filterAccount, dateRange]);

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

  const formatDate = (timestamp: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(timestamp));
  };

  const getAccountName = (accountId: string) => {
    const account = accounts.find(acc => acc.id === accountId);
    return account ? `${account.type.charAt(0).toUpperCase() + account.type.slice(1)} ${account.accountNumber}` : 'Unknown Account';
  };

  const exportTransactions = () => {
    const csvContent = [
      ['Date', 'Type', 'Amount', 'Description', 'Account', 'Status'],
      ...filteredTransactions.map(transaction => [
        formatDate(transaction.timestamp),
        transaction.type,
        transaction.amount.toFixed(2),
        transaction.description,
        getAccountName(transaction.accountId),
        transaction.status
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const totalAmount = filteredTransactions.reduce((sum, transaction) => {
    if (transaction.type === 'deposit') return sum + transaction.amount;
    if (transaction.type === 'withdrawal') return sum - transaction.amount;
    return sum;
  }, 0);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Transaction History</h1>
          <p className="text-slate-600">View and manage all your transaction records.</p>
        </div>
        <button
          onClick={exportTransactions}
          className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center space-x-2"
        >
          <Download className="h-5 w-5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="lg:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>

          {/* Type Filter */}
          <div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdrawal">Withdrawals</option>
              <option value="transfer">Transfers</option>
            </select>
          </div>

          {/* Account Filter */}
          <div>
            <select
              value={filterAccount}
              onChange={(e) => setFilterAccount(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Accounts</option>
              {accounts.map(account => (
                <option key={account.id} value={account.id}>
                  {account.type.charAt(0).toUpperCase() + account.type.slice(1)} {account.accountNumber}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Filter */}
          <div>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last Month</option>
              <option value="year">Last Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <Filter className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900">{filteredTransactions.length}</p>
          <p className="text-slate-600">Filtered Results</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <ArrowDownLeft className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-green-600">
            {formatCurrency(filteredTransactions
              .filter(t => t.type === 'deposit')
              .reduce((sum, t) => sum + t.amount, 0))}
          </p>
          <p className="text-slate-600">Total Deposits</p>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '300ms' }}>
          <div className="flex items-center justify-between mb-4">
            <div className="bg-red-100 p-3 rounded-xl">
              <ArrowUpRight className="h-6 w-6 text-red-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-red-600">
            {formatCurrency(filteredTransactions
              .filter(t => t.type === 'withdrawal')
              .reduce((sum, t) => sum + t.amount, 0))}
          </p>
          <p className="text-slate-600">Total Withdrawals</p>
        </div>
      </div>

      {/* Transaction List */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 animate-slide-up" style={{ animationDelay: '400ms' }}>
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Transaction Details</h2>
        </div>
        
        <div className="divide-y divide-slate-100">
          {filteredTransactions.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <p className="text-slate-500 text-lg">No transactions found</p>
              <p className="text-slate-400">Try adjusting your filters</p>
            </div>
          ) : (
            filteredTransactions.map((transaction, index) => {
              const iconConfig = getTransactionIcon(transaction.type);
              return (
                <div
                  key={transaction.id}
                  className="p-6 hover:bg-slate-50 transition-all duration-200 cursor-pointer group animate-slide-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`${iconConfig.bg} p-3 rounded-xl group-hover:scale-110 transition-transform duration-200`}>
                        <iconConfig.icon className={`h-5 w-5 ${iconConfig.color}`} />
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900 mb-1">{transaction.description}</h3>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                          <span>{formatDate(transaction.timestamp)}</span>
                          <span>•</span>
                          <span>{getAccountName(transaction.accountId)}</span>
                          {transaction.targetAccountId && (
                            <>
                              <span>→</span>
                              <span>{getAccountName(transaction.targetAccountId)}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <p className={`text-xl font-bold mb-1 ${
                        transaction.type === 'deposit' ? 'text-green-600' :
                        transaction.type === 'withdrawal' ? 'text-red-600' : 'text-blue-600'
                      }`}>
                        {formatAmount(transaction.amount, transaction.type)}
                      </p>
                      <div className="flex items-center space-x-2 justify-end">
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
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}