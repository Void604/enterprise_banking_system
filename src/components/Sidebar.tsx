import React from 'react';
import { 
  Home, 
  CreditCard, 
  ArrowUpDown, 
  History, 
  User, 
  Settings,
  PieChart,
  Shield
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  setActiveView: (view: string) => void;
}

const navigation = [
  { name: 'Dashboard', key: 'dashboard', icon: Home },
  { name: 'Accounts', key: 'accounts', icon: CreditCard },
  { name: 'Transactions', key: 'transactions', icon: ArrowUpDown },
  { name: 'History', key: 'history', icon: History },
  { name: 'Profile', key: 'profile', icon: User },
];

const secondaryNavigation = [
  { name: 'Analytics', key: 'analytics', icon: PieChart },
  { name: 'Security', key: 'security', icon: Shield },
  { name: 'Settings', key: 'settings', icon: Settings },
];

export default function Sidebar({ activeView, setActiveView }: SidebarProps) {
  return (
    <div className="fixed inset-y-0 left-0 w-64 bg-gradient-to-b from-slate-900 to-slate-800 shadow-xl z-20">
      <div className="flex items-center h-16 px-6 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <CreditCard className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-xl font-bold text-white">SecureBank</span>
        </div>
      </div>
      
      <nav className="mt-8 px-4">
        <div className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.key}
              onClick={() => setActiveView(item.key)}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                activeView === item.key
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'text-slate-300 hover:bg-slate-700 hover:text-white hover:transform hover:scale-105'
              }`}
            >
              <item.icon className={`mr-3 h-5 w-5 ${
                activeView === item.key ? 'text-white' : 'text-slate-400 group-hover:text-white'
              }`} />
              {item.name}
              {activeView === item.key && (
                <div className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse" />
              )}
            </button>
          ))}
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-700">
          <div className="space-y-2">
            {secondaryNavigation.map((item) => (
              <button
                key={item.key}
                onClick={() => setActiveView(item.key)}
                className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 group ${
                  activeView === item.key
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white hover:transform hover:scale-105'
                }`}
              >
                <item.icon className={`mr-3 h-5 w-5 ${
                  activeView === item.key ? 'text-white' : 'text-slate-400 group-hover:text-white'
                }`} />
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}