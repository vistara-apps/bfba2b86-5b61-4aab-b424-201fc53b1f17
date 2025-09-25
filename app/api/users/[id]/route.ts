import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/types';

// In a real app, this would be a database
// For now, we'll use a simple in-memory store
let users: User[] = [];

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;
    const user = users.find(u => u.userId === userId);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;
    const body = await request.json();

    const userIndex = users.findIndex(u => u.userId === userId);
    if (userIndex === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Update user (only allow certain fields to be updated)
    const allowedFields = ['username', 'profilePicture', 'learningPaths', 'guilds', 'achievements', 'tokens'];
    const updates: Partial<User> = {};

    for (const field of allowedFields) {
      if (body[field] !== undefined) {
        updates[field as keyof User] = body[field];
      }
    }

    users[userIndex] = { ...users[userIndex], ...updates };

    return NextResponse.json(users[userIndex]);
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const userId = params.id;
    const userIndex = users.findIndex(u => u.userId === userId);

    if (userIndex === -1) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    users.splice(userIndex, 1);

    return NextResponse.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

