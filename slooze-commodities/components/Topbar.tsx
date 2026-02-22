'use client';

import { Moon, Sun, LogOut, ChevronDown } from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function Topbar() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!user) return null;

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-3 sticky top-0 z-10 backdrop-blur-md bg-opacity-95 dark:bg-opacity-95">
      <div className="flex items-center justify-between">
        <div className="animate-slideIn">
          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Slooze Commodities
          </h1>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Inventory Management System
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* User Info Card */}
          <div className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600 shadow-sm animate-slideIn">
            <div className="flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white font-bold text-sm shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="text-left hidden md:block">
              <p className="text-xs font-semibold text-gray-900 dark:text-white leading-tight">
                {user.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 leading-tight">
                {user.email}
              </p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                user.role === 'MANAGER'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md'
                  : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-md'
              }`}
            >
              {user.role === 'MANAGER' ? '👔 Manager' : '📦 Keeper'}
            </span>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="relative p-2.5 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 transition-all duration-300 shadow-sm"
            aria-label="Toggle theme"
          >
            <div className="relative w-5 h-5">
              <Sun className={`absolute w-5 h-5 text-amber-500 transition-all duration-500 ${
                theme === 'light' ? 'rotate-0 scale-100 opacity-100' : 'rotate-180 scale-0 opacity-0'
              }`} />
              <Moon className={`absolute w-5 h-5 text-indigo-400 transition-all duration-500 ${
                theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-180 scale-0 opacity-0'
              }`} />
            </div>
          </button>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 text-xs font-bold text-red-600 hover:text-white bg-red-50 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 dark:bg-red-900/20 dark:text-red-400 dark:hover:text-white rounded-lg transition-all duration-300 shadow-sm hover:shadow-md"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}