'use client';

import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { DASHBOARD_MENU_ITEMS, UserRole, getRoleLabel } from '@/lib/permissions';
import { Check, X, Shield, Lock, Unlock } from 'lucide-react';

const roles: UserRole[] = ['admin', 'doctor', 'nurse', 'receptionist', 'lab_technician'];

export default function PermissionsTablePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">جدول صلاحيات الوصول</h1>
          <p className="text-gray-500">نظرة عامة على الميزات المتاحة لكل دور وظيفي</p>
        </div>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="bg-gray-50 dark:bg-gray-800/50">
          <div className="flex items-center gap-2">
            <Shield className="text-medical-blue" />
            <h2 className="text-lg font-bold">مصفوفة الصلاحيات</h2>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-700">
                  <th className="p-4 border-b border-gray-200 dark:border-gray-600 font-bold">الميزة / الصفحة</th>
                  {roles.map(role => (
                    <th key={role} className="p-4 border-b border-gray-200 dark:border-gray-600 text-center font-bold">
                      {getRoleLabel(role)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DASHBOARD_MENU_ITEMS.map((item, index) => (
                  <tr 
                    key={item.href} 
                    className={index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50/50 dark:bg-gray-800/50'}
                  >
                    <td className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center gap-3">
                        <item.icon size={18} className="text-gray-400" />
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </td>
                    {roles.map(role => {
                      const hasAccess = item.roles.includes(role);
                      return (
                        <td 
                          key={`${role}-${item.name}`} 
                          className="p-4 border-b border-gray-200 dark:border-gray-700 text-center"
                        >
                          {hasAccess ? (
                            <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600">
                              <Unlock size={16} />
                            </div>
                          ) : (
                            <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 text-red-400">
                              <Lock size={16} />
                            </div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Role Descriptions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map(role => (
          <Card key={role} className="border-t-4 border-t-medical-blue">
            <CardHeader>
              <h3 className="font-bold text-lg">{getRoleLabel(role)}</h3>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {DASHBOARD_MENU_ITEMS.filter(item => item.roles.includes(role)).slice(0, 5).map(item => (
                  <li key={item.name} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Check size={14} className="text-green-500" />
                    {item.name}
                  </li>
                ))}
                {DASHBOARD_MENU_ITEMS.filter(item => item.roles.includes(role)).length > 5 && (
                  <li className="text-xs text-medical-blue font-medium">+ ميزات أخرى</li>
                )}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
