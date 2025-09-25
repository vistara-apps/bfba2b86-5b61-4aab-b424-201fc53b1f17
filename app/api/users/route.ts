import { NextRequest, NextResponse } from 'next/server';
import { User } from '@/lib/types';
import { generateId } from '@/lib/utils';

// In a real app, this would be a database
// For now, we'll use a simple in-memory store
let users: User[] = [];

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const walletAddress = searchParams.get('walletAddress');

    if (walletAddress) {
      const user = users.find(u => u.walletAddress.toLowerCase() === walletAddress.toLowerCase());
      if (!user) {
        return NextResponse.json({ error: 'User not found' }, { status: 404 });
      }
      return NextResponse.json(user);
    }

    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.walletAddress || !body.username) {
      return NextResponse.json(
        { error: 'walletAddress and username are required' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = users.find(u => u.walletAddress.toLowerCase() === body.walletAddress.toLowerCase());
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      );
    }

    // Check if username is taken
    const usernameTaken = users.find(u => u.username.toLowerCase() === body.username.toLowerCase());
    if (usernameTaken) {
      return NextResponse.json(
        { error: 'Username already taken' },
        { status: 409 }
      );
    }

    const newUser: User = {
      userId: generateId(),
      walletAddress: body.walletAddress,
      username: body.username,
      profilePicture: body.profilePicture || '',
      learningPaths: body.learningPaths || [],
      guilds: body.guilds || [],
      achievements: body.achievements || [],
      tokens: body.tokens || 0,
    };

    users.push(newUser);

    return NextResponse.json(newUser, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

