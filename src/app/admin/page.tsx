import { 
  Users, 
  Calendar, 
  Stethoscope, 
  CreditCard,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  Baby,
  Activity
} from 'lucide-react';

const stats = [
  { 
    title: 'إجمالي المريضات', 
    value: '2,543', 
    change: '+12.5%', 
    trend: 'up',
    icon: Users,
    color: 'bg-blue-500',
  },
  { 
    title: 'مواعيد اليوم', 
    value: '28', 
    change: '+5.2%', 
    trend: 'up',
    icon: Calendar,
    color: 'bg-green-500',
  },
  { 
    title: 'العمليات الشهرية', 
    value: '156', 
    change: '-2.3%', 
    trend: 'down',
    icon: Stethoscope,
    color: 'bg-purple-500',
  },
  { 
    title: 'الإيرادات الشهرية', 
    value: '485,000', 
    change: '+18.7%', 
    trend: 'up',
    icon: CreditCard,
    color: 'bg-yellow-500',
    currency: 'جنيه',
  },
];

const recentAppointments = [
  { name: 'سارة أحمد', service: 'متابعة حمل', time: '09:00 ص', status: 'confirmed' },
  { name: 'منى خالد', service: 'كشف طبي', time: '09:30 ص', status: 'waiting' },
  { name: 'هالة محمد', service: 'استشارة حقن مجهري', time: '10:00 ص', status: 'confirmed' },
  { name: 'نورا أحمد', service: 'متابعة', time: '10:30 ص', status: 'pending' },
  { name: 'ريم سعيد', service: 'سونار', time: '11:00 ص', status: 'confirmed' },
];

const ivfStats = [
  { label: 'دورات نشطة', value: 24, icon: Activity, color: 'text-blue-500' },
  { label: 'سحب بويضات اليوم', value: 3, icon: Baby, color: 'text-pink-500' },
  { label: 'زرع أجنة اليوم', value: 2, icon: TrendingUp, color: 'text-green-500' },
  { label: 'نسبة النجاح الشهرية', value: '68%', icon: ArrowUpRight, color: 'text-purple-500' },
];

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-medical-blue to-medical-blue-dark rounded-2xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">مرحباً بك في لوحة التحكم</h1>
        <p className="text-white/80">هذا ملخص نشاط العيادة اليوم</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                <stat.icon size={24} className="text-white" />
              </div>
              <div className={`flex items-center gap-1 text-sm ${
                stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
              }`}>
                {stat.trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-500 dark:text-gray-400 text-sm mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {stat.value}
              {stat.currency && <span className="text-sm font-normal mr-1">{stat.currency}</span>}
            </p>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Appointments */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">مواعيد اليوم</h2>
            <a href="/admin/appointments" className="text-medical-blue text-sm hover:underline">
              عرض الكل
            </a>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentAppointments.map((appointment, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-medical-blue/10 flex items-center justify-center text-medical-blue font-bold">
                      {appointment.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">{appointment.name}</p>
                      <p className="text-sm text-gray-500">{appointment.service}</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-medium text-gray-800 dark:text-white">{appointment.time}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      appointment.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      appointment.status === 'waiting' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {appointment.status === 'confirmed' ? 'مؤكد' :
                       appointment.status === 'waiting' ? 'في الانتظار' : 'معلق'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* IVF Center Stats */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white">مركز الحقن المجهري</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {ivfStats.map((stat, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl"
                >
                  <div className="flex items-center gap-3">
                    <stat.icon size={20} className={stat.color} />
                    <span className="text-gray-600 dark:text-gray-300">{stat.label}</span>
                  </div>
                  <span className="text-xl font-bold text-gray-800 dark:text-white">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'إضافة مريضة', href: '/admin/patients/new', icon: Users },
          { label: 'حجز جديد', href: '/admin/appointments/new', icon: Calendar },
          { label: 'بدء دورة علاج', href: '/admin/ivf/new', icon: Baby },
          { label: 'إضافة تقرير', href: '/admin/reports/new', icon: Activity },
        ].map((action, index) => (
          <a
            key={index}
            href={action.href}
            className="flex items-center gap-3 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-shadow group"
          >
            <div className="w-10 h-10 rounded-lg bg-medical-blue/10 flex items-center justify-center group-hover:bg-medical-blue group-hover:text-white transition-colors">
              <action.icon size={20} className="text-medical-blue group-hover:text-white" />
            </div>
            <span className="font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
