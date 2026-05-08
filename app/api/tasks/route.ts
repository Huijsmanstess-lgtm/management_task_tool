import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Task from '@/lib/models/Task';

// GET - Alle taken ophalen
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const tasks = await Task.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: tasks }, { status: 200 });
  } catch (error) {
    console.error('GET /api/tasks error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch tasks' },
      { status: 500 }
    );
  }
}

// POST - Nieuwe taak aanmaken
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, description, userId } = body;

    if (!title || !userId) {
      return NextResponse.json(
        { success: false, error: 'Title and userId are required' },
        { status: 400 }
      );
    }

    await connectDB();

    const task = await Task.create({
      title,
      description,
      userId,
    });

    return NextResponse.json({ success: true, data: task }, { status: 201 });
  } catch (error) {
    console.error('POST /api/tasks error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create task' },
      { status: 500 }
    );
  }
}
