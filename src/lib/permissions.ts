import { 
  LayoutDashboard, 
  Users, 
  Calendar,
  Stethoscope,
  Microscope,
  FileText,
  MessageSquare,
  Star,
  Settings,
  CreditCard,
  BarChart3,
  Building,
  UserCog
} from 'lucide-react';

export type UserRole = 'admin' | 'doctor' | 'nurse' | 'receptionist' | 'patient' | 'lab_technician';

export interface MenuItem {
  name: string;
  href: string;
  icon: any;
  roles: UserRole[];
}

export const DASHBOARD_MENU_ITEMS: MenuItem[] = [
  { 
    name: 'لوحة التحكم', 
    href: '/admin', 
    icon: LayoutDashboard, 
    roles: ['admin', 'doctor', 'nurse', 'receptionist', 'lab_technician'] 
  },
  { 
    name: 'المريضات', 
    href: '/admin/patients', 
    icon: Users, 
    roles: ['admin', 'doctor', 'nurse', 'receptionist'] 
  },
  { 
    name: 'المواعيد', 
    href: '/admin/appointments', 
    icon: Calendar, 
    roles: ['admin', 'doctor', 'nurse', 'receptionist'] 
  },
  { 
    name: 'العمليات', 
    href: '/admin/surgeries', 
    icon: Stethoscope, 
    roles: ['admin', 'doctor'] 
  },
  { 
    name: 'مركز الحقن المجهري', 
    href: '/admin/ivf', 
    icon: Microscope, 
    roles: ['admin', 'doctor', 'lab_technician'] 
  },
  { 
    name: 'المحتوى', 
    href: '/admin/content', 
    icon: FileText, 
    roles: ['admin', 'doctor'] 
  },
  { 
    name: 'الرسائل', 
    href: '/admin/messages', 
    icon: MessageSquare, 
    roles: ['admin', 'receptionist'] 
  },
  { 
    name: 'التقييمات', 
    href: '/admin/reviews', 
    icon: Star, 
    roles: ['admin'] 
  },
  { 
    name: 'المدفوعات', 
    href: '/admin/payments', 
    icon: CreditCard, 
    roles: ['admin', 'receptionist'] 
  },
  { 
    name: 'التقارير', 
    href: '/admin/reports', 
    icon: BarChart3, 
    roles: ['admin', 'doctor'] 
  },
  { 
    name: 'الفروع', 
    href: '/admin/branches', 
    icon: Building, 
    roles: ['admin'] 
  },
  { 
    name: 'الفريق الطبي', 
    href: '/admin/staff', 
    icon: UserCog, 
    roles: ['admin'] 
  },
  { 
    name: 'الإعدادات', 
    href: '/admin/settings', 
    icon: Settings, 
    roles: ['admin'] 
  },
];

export const getRoleLabel = (role: UserRole): string => {
  const labels: Record<UserRole, string> = {
    admin: 'مدير النظام',
    doctor: 'طبيب استشاري',
    nurse: 'طاقم تمريض',
    receptionist: 'موظف استقبال',
    lab_technician: 'فني معمل',
    patient: 'مريضة',
  };
  return labels[role] || role;
};

export const hasPermission = (userRole: UserRole, menuItem: MenuItem): boolean => {
  return menuItem.roles.includes(userRole);
};
