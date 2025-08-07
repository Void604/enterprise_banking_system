import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, CreditCard } from 'lucide-react';
import { useBanking } from '../context/BankingContext';
import { formatCurrency } from '../utils/currency';
import AccountCard from './AccountCard';
import RecentTransactions from './RecentTransactions';
import QuickActions from './QuickActions';

export default function Dashboard() {
  const { state } = useBanking();
  const { accounts, transactions } = state;

  const totalBalance = accounts.reduce((sum, account) => {
    return account.type === 'credit' ? sum + account.balance : sum + account.balance;
  }, 0);

  const recentTransactions = transactions.slice(0, 5);
  const monthlyIncome = transactions
    .filter(t => t.type === 'deposit' && t.timestamp.getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);
  const monthlyExpenses = transactions
    .filter(t => t.type === 'withdrawal' && t.timestamp.getMonth() === new Date().getMonth())
    .reduce((sum, t) => sum + t.amount, 0);

  const stats = [
    {
      title: 'Total Balance',
      value: formatCurrency(totalBalance),
      change: '+2.5%',
      trending: 'up',
      icon: DollarSign,
      color: 'bg-gradient-to-r from-green-500 to-emerald-600',
    },
    {
      title: 'Monthly Income',
      value: formatCurrency(monthlyIncome),
      change: '+12.3%',
      trending: 'up',
      icon: TrendingUp,
      color: 'bg-gradient-to-r from-blue-500 to-cyan-600',
    },
    {
      title: 'Monthly Expenses',
      value: formatCurrency(monthlyExpenses),
      change: '-5.2%',
      trending: 'down',
      icon: TrendingDown,
      color: 'bg-gradient-to-r from-purple-500 to-pink-600',
    },
    {
      title: 'Active Accounts',
      value: accounts.filter(a => a.isActive).length.toString(),
      change: 'No change',
      trending: 'neutral',
      icon: CreditCard,
      color: 'bg-gradient-to-r from-orange-500 to-red-600',
    },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, {state.customer.firstName}! 👋</h1>
        <p className="text-slate-600">Here's what's happening with your accounts today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={stat.title}
            className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-xl shadow-lg`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className={`flex items-center text-sm font-medium ${
                stat.trending === 'up' ? 'text-green-600' : 
                stat.trending === 'down' ? 'text-red-600' : 'text-slate-600'
              }`}>
                {stat.trending === 'up' && <TrendingUp className="h-4 w-4 mr-1" />}
                {stat.trending === 'down' && <TrendingDown className="h-4 w-4 mr-1" />}
                {stat.change}
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</p>
              <p className="text-slate-600 text-sm">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Accounts Overview */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Your Accounts</h2>
            <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm hover:underline">
              View All
            </button>
          </div>
          <div className="space-y-4">
            {accounts.map((account, index) => (
              <div
                key={account.id}
                className="animate-slide-in"
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <AccountCard account={account} />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions & Recent Transactions */}
        <div className="space-y-6">
          <div className="animate-slide-in" style={{ animationDelay: '700ms' }}>
            <QuickActions />
          </div>
          <div className="animate-slide-in" style={{ animationDelay: '800ms' }}>
            <RecentTransactions transactions={recentTransactions} />
          </div>
        </div>
      </div>
    </div>
  );
}