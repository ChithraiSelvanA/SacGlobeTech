import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, serviceType, budget, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    const refId = 'SGT-' + Math.floor(100000 + Math.random() * 900000);

    return NextResponse.json({
      success: true,
      refId,
      message: 'Inquiry received successfully.',
      data: { name, email, serviceType, budget, message },
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process inquiry.' },
      { status: 500 }
    );
  }
}
