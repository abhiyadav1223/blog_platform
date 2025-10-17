import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import User from '@/models/User';
import { verifyToken, getTokenFromRequest, createSlug } from '@/lib/auth';
import { validateBlogPost } from '@/lib/validation';

// GET /api/posts - Get all published posts (or all posts if admin)
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const skip = (page - 1) * limit;

    // Check if user is authenticated as admin
    const token = getTokenFromRequest(request);
    let isAdmin = false;
    
    if (token) {
      const payload = verifyToken(token);
      if (payload) {
        const user = await User.findById(payload.userId);
        isAdmin = user && user.role === 'admin';
      }
    }

    // If admin, show all posts; otherwise show only published posts
    const filter = isAdmin ? {} : { published: true };
    
    const posts = await BlogPost.find(filter)
      .populate('author', 'name email')
      .select('-content') // Exclude full content for list view
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await BlogPost.countDocuments(filter);

    return NextResponse.json({
      posts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Get posts error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/posts - Create new post (Admin only)
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    // Check authentication
    const token = getTokenFromRequest(request);
    if (!token) {
      return NextResponse.json({ error: 'Authentication required' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    // Check if user is admin
    const user = await User.findById(payload.userId);
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: 'Admin access required' }, { status: 403 });
    }

    const data = await request.json();
    const { title, content, excerpt, tags, metaTitle, metaDescription, published } = data;

    // Validation
    const errors = validateBlogPost({ title, content, excerpt });
    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // Create slug
    const slug = createSlug(title);

    // Check if slug already exists
    const existingPost = await BlogPost.findOne({ slug });
    if (existingPost) {
      return NextResponse.json(
        { error: 'A post with this title already exists' },
        { status: 400 }
      );
    }

    // Create post
    const post = await BlogPost.create({
      title,
      slug,
      content,
      excerpt,
      author: user._id,
      published: published || false,
      tags: tags || [],
      metaTitle: metaTitle || title,
      metaDescription: metaDescription || excerpt,
    });

    await post.populate('author', 'name email');

    return NextResponse.json({
      message: 'Post created successfully',
      post,
    }, { status: 201 });
  } catch (error) {
    console.error('Create post error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
