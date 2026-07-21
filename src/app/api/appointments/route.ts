import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { appointments, patients, services, branches } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get('date');
    const status = searchParams.get('status');

    // For now, return mock data since database might not be set up
    const mockAppointments = [
      {
        id: '1',
        patientName: 'سارة أحمد',
        service: 'متابعة حمل',
        date: '2024-01-20',
        time: '09:00',
        status: 'confirmed',
        branch: 'فرع الدقي'
      },
      {
        id: '2',
        patientName: 'منى خالد',
        service: 'كشف طبي',
        date: '2024-01-20',
        time: '09:30',
        status: 'pending',
        branch: 'فرع الدقي'
      }
    ];

    return NextResponse.json({
      success: true,
      data: mockAppointments
    });
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch appointments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { patientId, branchId, serviceId, date, time, notes } = body;

    // Validate required fields
    if (!patientId || !branchId || !date || !time) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // For now, return mock response
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      patientId,
      branchId,
      serviceId,
      appointmentDate: date,
      appointmentTime: time,
      status: 'pending',
      notes,
      createdAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      data: newAppointment,
      message: 'تم حجز الموعد بنجاح'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating appointment:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create appointment' },
      { status: 500 }
    );
  }
}
