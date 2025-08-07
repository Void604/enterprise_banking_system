import React from 'react';
import { Bell, Search, User } from 'lucide-react';
import { useBanking } from '../context/BankingContext';

export default function Header() {
  const { state } = useBanking();
  const { customer } = state;

  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
            <input
              type="text"
              placeholder="Search transactions, accounts..."
              className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 w-80"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          <div className="relative">
            <button className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 transform hover:scale-105">
              <Bell className="h-5 w-5" />
            </button>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
              3
            </span>
          </div>
          
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-semibold text-slate-900">{customer.firstName} {customer.lastName}</p>
              <p className="text-slate-500">Premium Member</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}