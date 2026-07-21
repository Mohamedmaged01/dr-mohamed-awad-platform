'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter,
  Calendar,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  MoreVertical,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

const appointments = [
  { 
    id: '1', 
    patientName: 'سارة أحمد محمد', 
    patientPhone: '01012345678',
    service: 'متابعة حمل',
    date: '2024-01-20',
    time: '09:00',
    branch: 'فرع الدقي',
    status: 'confirmed',
    notes: ''
  },
  { 
    id: '2', 
    patientName: 'منى خالد إبراهيم', 
    patientPhone: '01098765432',
    service: 'كشف طبي',
    date: '2024-01-20',
    time: '09:30',
    branch: 'فرع الدقي',
    status: 'waiting',
    notes: ''
  },
  { 
    id: '3', 
    patientName: 'هالة محمد عبدالله', 
    patientPhone: '01234567890',
    service: 'استشارة حقن مجهري',
    date: '2024-01-20',
    time: '10:00',
    branch: 'فرع الدقي',
    status: 'confirmed',
    notes: 'مراجعة التحاليل'
  },
  { 
    id: '4', 
    patientName: 'نورا أحمد سعيد', 
    patientPhone: '01111222333',
    service: 'متابعة',
    date: '2024-01-20',
    time: '10:30',
    branch: 'فرع المعادي',
    status: 'pending',
    notes: ''
  },
  { 
    id: '5', 
    patientName: 'ريم محمود علي', 
    patientPhone: '01555666777',
    service: 'سونار 4D',
    date: '2024-01-20',
    time: '11:00',
    branch: 'فرع الدقي',
    status: 'cancelled',
    notes: 'تم الإلغاء بطلب المريضة'
  },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  confirmed: { label: 'مؤكد', color: 'bg-green-100 text-green-700', icon: CheckCircle },
  waiting: { label: 'في الانتظار', color: 'bg-yellow-100 text-yellow-700', icon: Clock },
  pending: { label: 'معلق', color: 'bg-blue-100 text-blue-700', icon: AlertCircle },
  cancelled: { label: 'ملغي', color: 'bg-red-100 text-red-700', icon: XCircle },
  completed: { label: 'مكتمل', color: 'bg-gray-100 text-gray-700', icon: CheckCircle },
};

export default function AppointmentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">إدارة المواعيد</h1>
          <p className="text-gray-500">مواعيد اليوم: {appointments.filter(a => a.date === selectedDate).length}</p>
        </div>
        <div className="flex gap-3">
          <div className="flex rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <button 
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-sm ${viewMode === 'list' ? 'bg-medical-blue text-white' : 'bg-white dark:bg-gray-800'}`}
            >
              قائمة
            </button>
            <button 
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 text-sm ${viewMode === 'calendar' ? 'bg-medical-blue text-white' : 'bg-white dark:bg-gray-800'}`}
            >
              تقويم
            </button>
          </div>
          <Button variant="primary" leftIcon={<Plus size={18} />}>
            حجز جديد
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="بحث بالاسم أو الهاتف..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search size={18} />}
              />
            </div>
            <Input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-auto"
            />
            <Button variant="outline" leftIcon={<Filter size={18} />}>
              تصفية
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* List View */}
      {viewMode === 'list' && (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {appointments.map((appointment) => {
                const statusInfo = statusConfig[appointment.status];
                const StatusIcon = statusInfo.icon;
                return (
                  <div 
                    key={appointment.id}
                    className="p-4 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-center min-w-[60px]">
                        <div className="text-2xl font-bold text-medical-blue">{appointment.time}</div>
                      </div>
                      <div className="w-px h-12 bg-gray-200 dark:bg-gray-700" />
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-800 dark:text-white">{appointment.patientName}</h3>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusInfo.color}`}>
                            <StatusIcon size={12} className="inline mr-1" />
                            {statusInfo.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                          <span>{appointment.service}</span>
                          <span>•</span>
                          <span>{appointment.branch}</span>
                          <span>•</span>
                          <span>{appointment.patientPhone}</span>
                        </div>
                        {appointment.notes && (
                          <p className="text-sm text-gray-400 mt-1">📝 {appointment.notes}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {appointment.status === 'pending' && (
                        <>
                          <Button variant="outline" size="sm">
                            تأكيد
                          </Button>
                          <Button variant="ghost" size="sm" className="text-red-500">
                            إلغاء
                          </Button>
                        </>
                      )}
                      {appointment.status === 'confirmed' && (
                        <Button variant="primary" size="sm">
                          بدء الكشف
                        </Button>
                      )}
                      <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                        <MoreVertical size={18} className="text-gray-500" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Calendar View */}
      {viewMode === 'calendar' && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <ChevronRight size={20} />
            </button>
            <h3 className="text-lg font-bold text-gray-800 dark:text-white">يناير 2024</h3>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <ChevronLeft size={20} />
            </button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-1">
              {['سبت', 'أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة'].map((day) => (
                <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 5; // Offset for starting day
                const isCurrentMonth = day >= 1 && day <= 31;
                const isToday = day === 20;
                const hasAppointments = [15, 18, 20, 22, 25, 28].includes(day);
                
                return (
                  <div 
                    key={i}
                    className={`aspect-square p-2 rounded-lg ${
                      !isCurrentMonth ? 'text-gray-300' :
                      isToday ? 'bg-medical-blue text-white' :
                      hasAppointments ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    } ${isCurrentMonth ? 'hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer' : ''}`}
                  >
                    {isCurrentMonth && (
                      <div className="text-center">
                        <div className="text-sm font-medium">{day}</div>
                        {hasAppointments && !isToday && (
                          <div className="w-1.5 h-1.5 bg-medical-blue rounded-full mx-auto mt-1" />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'إجمالي المواعيد', value: 28, color: 'bg-blue-500' },
          { label: 'مؤكدة', value: 18, color: 'bg-green-500' },
          { label: 'في الانتظار', value: 6, color: 'bg-yellow-500' },
          { label: 'ملغية', value: 4, color: 'bg-red-500' },
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-3 h-12 rounded-full ${stat.color}`} />
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
