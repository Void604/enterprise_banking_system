import React from 'react';
import { Send, Download, Upload, Plus, ArrowUpDown } from 'lucide-react';

export default function QuickActions() {
  const actions = [
    {
      name: 'Transfer',
      icon: ArrowUpDown,
      color: 'bg-blue-500 hover:bg-blue-600',
      description: 'Send money'
    },
    {
      name: 'Deposit',
      icon: Upload,
      color: 'bg-green-500 hover:bg-green-600',
      description: 'Add funds'
    },
    {
      name: 'Withdraw',
      icon: Download,
      color: 'bg-orange-500 hover:bg-orange-600',
      description: 'Get cash'
    },
    {
      name: 'Pay Bills',
      icon: Send,
      color: 'bg-purple-500 hover:bg-purple-600',
      description: 'Quick pay'
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
      <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => (
          <button
            key={action.name}
            className="flex flex-col items-center p-4 rounded-xl border border-slate-200 hover:border-transparent hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className={`${action.color} p-3 rounded-xl shadow-lg mb-3 transition-all duration-300 group-hover:scale-110`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            <span className="font-semibold text-slate-900 mb-1">{action.name}</span>
            <span className="text-xs text-slate-500">{action.description}</span>
          </button>
        ))}
      </div>
      
      <button className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2">
        <Plus className="h-5 w-5" />
        <span>New Transaction</span>
      </button>
    </div>
  );
}