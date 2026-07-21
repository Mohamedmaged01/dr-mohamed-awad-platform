'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Menu, 
  X, 
  Bell, 
  Moon, 
  Sun, 
  LogOut, 
  ChevronDown,
  ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { DASHBOARD_MENU_ITEMS, UserRole, getRoleLabel, hasPermission } from '@/lib/permissions';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Simulation for demonstration: Default role is 'admin'
  const [currentRole, setCurrentRole] = useState<UserRole>('admin');
  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (isDark) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const filteredMenuItems = DASHBOARD_MENU_ITEMS.filter(item => hasPermission(currentRole, item));

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900" dir="rtl">
      {/* Sidebar */}
      <aside 
        className={cn(
          'fixed top-0 right-0 z-40 h-full bg-white dark:bg-gray-800 shadow-xl transition-all duration-300',
          isSidebarOpen ? 'w-64' : 'w-20'
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-700">
          {isSidebarOpen && (
            <Link href="/admin" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full gradient-medical flex items-center justify-center text-white font-bold">
                م.ع
              </div>
              <span className="font-bold text-gray-800 dark:text-white">لوحة التحكم</span>
            </Link>
          )}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-8rem)]">
          {filteredMenuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                  isActive
                    ? 'bg-medical-blue text-white'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                )}
              >
                <item.icon size={20} />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Role Switcher (Demo Only) */}
        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
          <button 
            onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
            className="flex items-center gap-2 w-full px-3 py-2 text-xs font-semibold text-medical-blue bg-white dark:bg-gray-800 border border-medical-blue/20 rounded-lg hover:bg-medical-blue hover:text-white transition-all"
          >
            <ShieldCheck size={16} />
            {isSidebarOpen && <span>تبديل الصلاحية (تجربة)</span>}
          </button>
          
          {showRoleSwitcher && isSidebarOpen && (
            <div className="absolute bottom-16 right-4 left-4 bg-white dark:bg-gray-700 shadow-2xl rounded-xl border border-gray-200 dark:border-gray-600 p-2 z-50">
              {(['admin', 'doctor', 'nurse', 'receptionist', 'lab_technician'] as UserRole[]).map((role) => (
                <button
                  key={role}
                  onClick={() => {
                    setCurrentRole(role);
                    setShowRoleSwitcher(false);
                  }}
                  className={cn(
                    'w-full text-right px-4 py-2 text-sm rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600',
                    currentRole === role ? 'text-medical-blue font-bold bg-medical-blue/10' : 'text-gray-600 dark:text-gray-300'
                  )}
                >
                  {getRoleLabel(role)}
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className={cn('transition-all duration-300', isSidebarOpen ? 'mr-64' : 'mr-20')}>
        {/* Top Bar */}
        <header className="h-16 bg-white dark:bg-gray-800 shadow-sm flex items-center justify-between px-6 sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-gray-800 dark:text-white">
              {DASHBOARD_MENU_ITEMS.find(item => item.href === pathname)?.name || 'لوحة التحكم'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 relative"
              >
                <Bell size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
              </button>
              {showNotifications && (
                <div className="absolute left-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50">
                  <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="font-bold text-gray-800 dark:text-white">الإشعارات</h3>
                  </div>
                  <div className="p-4 space-y-3 max-h-80 overflow-y-auto">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300">حجز جديد من سارة أحمد</p>
                      <p className="text-xs text-gray-500 mt-1">منذ 5 دقائق</p>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-gray-700 dark:text-gray-300">تم تأكيد موعد هالة محمد</p>
                      <p className="text-xs text-gray-500 mt-1">منذ 15 دقيقة</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="flex items-center gap-3 border-r border-gray-200 dark:border-gray-700 pr-4 mr-4">
              <div className="w-10 h-10 rounded-full bg-medical-blue text-white flex items-center justify-center font-bold">
                {currentRole.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-gray-800 dark:text-white">مستخدم المنصة</p>
                <p className="text-xs text-gray-500">{getRoleLabel(currentRole)}</p>
              </div>
            </div>

            <Link
              href="/"
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300"
            >
              <LogOut size={20} />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
