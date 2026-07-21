'use client';

import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  Filter,
  Download,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';

const patients = [
  { 
    id: '1', 
    fileNumber: 'P2024001', 
    name: 'سارة أحمد محمد', 
    phone: '01012345678', 
    email: 'sara@email.com',
    age: 32,
    type: 'حقن مجهري',
    lastVisit: '2024-01-15',
    status: 'active'
  },
  { 
    id: '2', 
    fileNumber: 'P2024002', 
    name: 'منى خالد إبراهيم', 
    phone: '01098765432', 
    email: 'mona@email.com',
    age: 28,
    type: 'متابعة حمل',
    lastVisit: '2024-01-14',
    status: 'active'
  },
  { 
    id: '3', 
    fileNumber: 'P2024003', 
    name: 'هالة محمد عبدالله', 
    phone: '01234567890', 
    email: 'hala@email.com',
    age: 35,
    type: 'جراحات مناظير',
    lastVisit: '2024-01-10',
    status: 'active'
  },
  { 
    id: '4', 
    fileNumber: 'P2024004', 
    name: 'نورا أحمد سعيد', 
    phone: '01111222333', 
    email: 'noura@email.com',
    age: 30,
    type: 'علاج تكيس',
    lastVisit: '2024-01-08',
    status: 'archived'
  },
  { 
    id: '5', 
    fileNumber: 'P2024005', 
    name: 'ريم محمود علي', 
    phone: '01555666777', 
    email: 'reem@email.com',
    age: 27,
    type: 'متابعة حمل',
    lastVisit: '2024-01-12',
    status: 'active'
  },
];

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<string | null>(null);

  const filteredPatients = patients.filter(p => 
    p.name.includes(searchQuery) || 
    p.fileNumber.includes(searchQuery) || 
    p.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">إدارة المريضات</h1>
          <p className="text-gray-500">إجمالي {patients.length} مريضة</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" leftIcon={<Download size={18} />}>
            تصدير Excel
          </Button>
          <Button variant="primary" leftIcon={<Plus size={18} />} onClick={() => setShowAddModal(true)}>
            إضافة مريضة
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="بحث بالاسم أو رقم الملف أو الهاتف..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search size={18} />}
              />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" leftIcon={<Filter size={18} />}>
                تصفية
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">رقم الملف</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">الاسم</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">الهاتف</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">العمر</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">نوع الحالة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">آخر زيارة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">الحالة</th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-gray-600 dark:text-gray-300">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {filteredPatients.map((patient) => (
                  <tr key={patient.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="px-6 py-4">
                      <span className="font-mono text-medical-blue">{patient.fileNumber}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-medical-blue/10 flex items-center justify-center text-medical-blue font-bold">
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800 dark:text-white">{patient.name}</p>
                          <p className="text-sm text-gray-500">{patient.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <a href={`tel:${patient.phone}`} className="text-gray-600 dark:text-gray-300 hover:text-medical-blue">
                        {patient.phone}
                      </a>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {patient.age} سنة
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                        {patient.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {new Date(patient.lastVisit).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        patient.status === 'active' 
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {patient.status === 'active' ? 'نشط' : 'مؤرشف'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="عرض">
                          <Eye size={18} className="text-gray-500" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="تعديل">
                          <Edit size={18} className="text-gray-500" />
                        </button>
                        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg" title="حذف">
                          <Trash2 size={18} className="text-red-500" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <p className="text-sm text-gray-500">عرض 1-5 من {patients.length}</p>
            <div className="flex gap-2">
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
                السابق
              </button>
              <button className="px-4 py-2 bg-medical-blue text-white rounded-lg text-sm">
                1
              </button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
                2
              </button>
              <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-800">
                التالي
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">إضافة مريضة جديدة</h2>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                ✕
              </button>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="الاسم الأول (عربي)" name="firstNameAr" required />
                  <Input label="اسم العائلة (عربي)" name="lastNameAr" required />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="رقم الهاتف" name="phone" type="tel" required />
                  <Input label="هاتف بديل" name="phoneAlt" type="tel" />
                </div>
                <Input label="البريد الإلكتروني" name="email" type="email" />
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="تاريخ الميلاد" name="dateOfBirth" type="date" />
                  <Input label="الرقم القومي" name="nationalId" />
                </div>
                <Input label="العنوان" name="address" />
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="فصيلة الدم" name="bloodType" />
                  <Input label="جهة الطوارئ" name="emergencyContact" />
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={() => setShowAddModal(false)}>
                    إلغاء
                  </Button>
                  <Button variant="primary">
                    حفظ المريضة
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
