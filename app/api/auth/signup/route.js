import { NextResponse } from 'next/server';
import connectDB from '@/db/connectDb';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(request) {
  try {
    const { name, email, password } = await request.json();

    // Validate input
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Password must be at least 6 characters long' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: 'User with this email already exists' },
        { status: 409 }
      );
    }

    // Check if username is available
    const username = email.split('@')[0];
    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      // Generate a unique username
      let newUsername = username;
      let counter = 1;
      while (await User.findOne({ username: newUsername })) {
        newUsername = `${username}${counter}`;
        counter++;
      }
      username = newUsername;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      username,
      password: hashedPassword,
      profilepic: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
      coverpic: `https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=400&fit=crop&crop=center`,
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser.toObject();

    return NextResponse.json(
      { 
        message: 'User created successfully',
        user: userWithoutPassword
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
