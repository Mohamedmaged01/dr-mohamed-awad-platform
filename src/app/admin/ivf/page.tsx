'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter,
  Activity,
  Baby,
  Syringe,
  FlaskConical,
  TrendingUp,
  Calendar,
  MoreVertical,
  Eye,
  ChevronLeft
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

const ivfCycles = [
  { 
    id: '1', 
    patientName: 'سارة أحمد', 
    cycleNumber: 1,
    cycleType: 'ICSI',
    protocol: 'Long Protocol',
    startDate: '2024-01-05',
    stage: 'stimulation',
    dayOfCycle: 8,
    nextAppointment: '2024-01-20',
    status: 'active'
  },
  { 
    id: '2', 
    patientName: 'منى خالد', 
    cycleNumber: 2,
    cycleType: 'IVF',
    protocol: 'Antagonist',
    startDate: '2024-01-03',
    stage: 'egg_retrieval',
    dayOfCycle: 12,
    nextAppointment: '2024-01-15',
    status: 'active'
  },
  { 
    id: '3', 
    patientName: 'هالة محمد', 
    cycleNumber: 1,
    cycleType: 'ICSI',
    protocol: 'Short Protocol',
    startDate: '2024-01-10',
    stage: 'consultation',
    dayOfCycle: 3,
    nextAppointment: '2024-01-18',
    status: 'active'
  },
  { 
    id: '4', 
    patientName: 'نورا أحمد', 
    cycleNumber: 1,
    cycleType: 'IUI',
    protocol: 'Natural',
    startDate: '2024-01-08',
    stage: 'embryo_transfer',
    dayOfCycle: 15,
    nextAppointment: '2024-01-25',
    status: 'active'
  },
];

const stageConfig: Record<string, { label: string; color: string; progress: number }> = {
  consultation: { label: 'استشارة', color: 'bg-gray-500', progress: 10 },
  stimulation: { label: 'تنشيط', color: 'bg-blue-500', progress: 30 },
  egg_retrieval: { label: 'سحب البويضات', color: 'bg-purple-500', progress: 50 },
  fertilization: { label: 'التخصيب', color: 'bg-pink-500', progress: 60 },
  embryo_transfer: { label: 'زرع الأجنة', color: 'bg-green-500', progress: 80 },
  pregnancy_test: { label: 'تحليل الحمل', color: 'bg-yellow-500', progress: 95 },
  completed: { label: 'مكتملة', color: 'bg-emerald-500', progress: 100 },
};

export default function IVFPage() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">مركز الحقن المجهري</h1>
          <p className="text-gray-500">{ivfCycles.length} دورة علاج نشطة</p>
        </div>
        <Button variant="primary" leftIcon={<Plus size={18} />}>
          بدء دورة جديدة
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'دورات نشطة', value: 24, icon: Activity, color: 'bg-blue-500' },
          { label: 'سحب بويضات اليوم', value: 3, icon: FlaskConical, color: 'bg-purple-500' },
          { label: 'زرع أجنة اليوم', value: 2, icon: Baby, color: 'bg-pink-500' },
          { label: 'نسبة النجاح', value: '68%', icon: TrendingUp, color: 'bg-green-500' },
        ].map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="بحث بالاسم..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search size={18} />}
              />
            </div>
            <Button variant="outline" leftIcon={<Filter size={18} />}>
              تصفية حسب المرحلة
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Cycles Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {ivfCycles.map((cycle) => {
          const stageInfo = stageConfig[cycle.stage];
          return (
            <Card key={cycle.id} className="overflow-hidden">
              <div className={`h-2 ${stageInfo.color}`} style={{ width: `${stageInfo.progress}%` }} />
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{cycle.patientName}</h3>
                    <p className="text-sm text-gray-500">
                      {cycle.cycleType} - الدورة #{cycle.cycleNumber}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${stageInfo.color} text-white`}>
                    {stageInfo.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">البروتوكول</p>
                    <p className="font-medium text-gray-800 dark:text-white">{cycle.protocol}</p>
                  </div>
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">يوم الدورة</p>
                    <p className="font-medium text-gray-800 dark:text-white">اليوم {cycle.dayOfCycle}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Calendar size={16} />
                    <span>الموعد القادم: {new Date(cycle.nextAppointment).toLocaleDateString('ar-EG')}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <Eye size={18} className="text-gray-500" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                      <MoreVertical size={18} className="text-gray-500" />
                    </button>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>تقدم الدورة</span>
                    <span>{stageInfo.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${stageInfo.color} rounded-full transition-all duration-500`}
                      style={{ width: `${stageInfo.progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Today's Tasks */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-bold text-gray-800 dark:text-white">مهام اليوم</h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { time: '09:00', task: 'متابعة تنشيط - سارة أحمد', type: 'follow-up' },
              { time: '10:00', task: 'سحب بويضات - منى خالد', type: 'retrieval' },
              { time: '11:30', task: 'زرع أجنة - نورا أحمد', type: 'transfer' },
              { time: '14:00', task: 'نتيجة تحليل حمل - ريم سعيد', type: 'test' },
            ].map((task, index) => (
              <div 
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="text-lg font-bold text-medical-blue">{task.time}</div>
                  <div className="w-px h-8 bg-gray-200 dark:bg-gray-600" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">{task.task}</p>
                    <p className="text-xs text-gray-500">
                      {task.type === 'follow-up' && 'متابعة'}
                      {task.type === 'retrieval' && 'سحب بويضات'}
                      {task.type === 'transfer' && 'زرع أجنة'}
                      {task.type === 'test' && 'تحليل حمل'}
                    </p>
                  </div>
                </div>
                <Button variant="outline" size="sm" rightIcon={<ChevronLeft size={16} />}>
                  عرض
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
