import { NextResponse } from 'next/server';

export async function GET() {
  try {
    return NextResponse.json({ message: 'Hello from server' }, { status: 200 });
  } catch (error) {
    console.error('Error processing GET request:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}