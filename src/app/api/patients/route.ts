import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { patients } from '@/db/schema';
import { eq, like, or } from 'drizzle-orm';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    // For now, return mock data
    const mockPatients = [
      {
        id: '1',
        fileNumber: 'P2024001',
        firstNameAr: 'سارة',
        lastNameAr: 'أحمد',
        phone: '01012345678',
        email: 'sara@email.com',
        dateOfBirth: '1992-05-15',
        status: 'active'
      },
      {
        id: '2',
        fileNumber: 'P2024002',
        firstNameAr: 'منى',
        lastNameAr: 'خالد',
        phone: '01098765432',
        email: 'mona@email.com',
        dateOfBirth: '1996-08-20',
        status: 'active'
      }
    ];

    return NextResponse.json({
      success: true,
      data: mockPatients,
      pagination: {
        page,
        limit,
        total: mockPatients.length,
        totalPages: 1
      }
    });
  } catch (error) {
    console.error('Error fetching patients:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch patients' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { firstNameAr, lastNameAr, phone, email, dateOfBirth, nationalId } = body;

    // Validate required fields
    if (!firstNameAr || !lastNameAr || !phone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate file number
    const year = new Date().getFullYear();
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');
    const fileNumber = `P${year}${random}`;

    // For now, return mock response
    const newPatient = {
      id: Math.random().toString(36).substr(2, 9),
      fileNumber,
      firstNameAr,
      lastNameAr,
      phone,
      email,
      dateOfBirth,
      nationalId,
      createdAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      data: newPatient,
      message: 'تم إضافة المريضة بنجاح'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating patient:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create patient' },
      { status: 500 }
    );
  }
}
