'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Sparkles } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Sidebar() {
  const pathname = usePathname();
  const { role } = useAuth();

  const menuItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
      allowedRoles: ['MANAGER'],
      gradient: 'from-purple-500 via-pink-500 to-red-500',
      emoji: '📊',
    },
    {
      name: 'Products',
      href: '/products',
      icon: Package,
      allowedRoles: ['MANAGER', 'STORE_KEEPER'],
      gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      emoji: '📦',
    },
  ];

  const visibleItems = menuItems.filter(
    (item) => !item.allowedRoles || item.allowedRoles.includes(role || '')
  );

  return (
    <aside className="w-64 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-r border-gray-200 dark:border-gray-700 min-h-screen flex flex-col shadow-xl">
      <div className="p-5 flex-1">
        {/* Logo */}
        <div className="mb-8 animate-slideIn">
          <div className="flex items-center gap-3 bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl shadow-lg">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <span className="text-2xl">📦</span>
              </div>
              <Sparkles className="w-3 h-3 text-yellow-300 absolute -top-1 -right-1 animate-pulse" />
            </div>
            <div>
              <span className="text-lg font-black text-white tracking-tight">
                Slooze
              </span>
              <p className="text-xs text-blue-100">Inventory Pro</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1.5">
          <p className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3 px-3">
            Navigation
          </p>
          {visibleItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative overflow-hidden ${
                  isActive
                    ? 'bg-gradient-to-r ' + item.gradient + ' text-white shadow-lg transform scale-105'
                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700/70 hover:transform hover:scale-102'
                }`}
                style={{ animationDelay: `${index * 75}ms` }}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 animate-shimmer"></div>
                )}
                
                <div className={`text-xl ${isActive ? 'animate-bounce-subtle' : ''}`}>
                  {item.emoji}
                </div>
                
                <span className="font-semibold text-sm relative z-10 flex-1">
                  {item.name}
                </span>
                
                {isActive && (
                  <div className="w-2 h-2 rounded-full bg-white shadow-lg animate-pulse"></div>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Tip */}
      <div className="p-5 border-t border-gray-200 dark:border-gray-700">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-600 rounded-xl p-4 shadow-inner">
          <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-2xl"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">💡</span>
              <p className="text-xs font-bold text-gray-700 dark:text-gray-200">
                Pro Tip
              </p>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
              Use keyboard shortcuts to navigate faster!
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}