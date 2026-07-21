import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { messages } from '@/db/schema';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, subject, message } = body;

    // Validate required fields
    if (!name || !phone || !message) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // For now, return mock response
    const newMessage = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      phone,
      email,
      subject,
      message,
      status: 'unread',
      source: 'website',
      createdAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      data: newMessage,
      message: 'تم إرسال رسالتك بنجاح'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating message:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
