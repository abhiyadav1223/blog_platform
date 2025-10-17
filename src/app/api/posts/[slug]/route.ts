import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BlogPost from '@/models/BlogPost';
import User from '@/models/User';
import { verifyToken, getTokenFromRequest } from '@/lib/auth';
import { validateBlogPost, validateRequired } from '@/lib/validation';

// GET /api/posts/[slug] - Get single post
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

    const post = await BlogPost.findOne({ slug, published: true })
      .populate('author', 'name email');

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    // Increment view count
    await BlogPost.findByIdAndUpdate(post._id, { $inc: { views: 1 } });

    return NextResponse.json({ post });
  } catch (error) {
    console.error('Get post error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT /api/posts/[slug] - Update post (Admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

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

    const post = await BlogPost.findOne({ slug });
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const data = await request.json();
    const { title, content, excerpt, tags, metaTitle, metaDescription, published } = data;

    // Only validate fields that are being updated
    const updateData: any = {};
    const errors = [];

    if (title !== undefined) {
      updateData.title = title;
      const titleError = validateRequired(title, 'title');
      if (titleError) errors.push(titleError);
    }

    if (content !== undefined) {
      updateData.content = content;
      const contentError = validateRequired(content, 'content');
      if (contentError) errors.push(contentError);
    }

    if (excerpt !== undefined) {
      updateData.excerpt = excerpt;
      const excerptError = validateRequired(excerpt, 'excerpt');
      if (excerptError) errors.push(excerptError);
    }

    if (tags !== undefined) updateData.tags = tags || [];
    if (metaTitle !== undefined) updateData.metaTitle = metaTitle || title;
    if (metaDescription !== undefined) updateData.metaDescription = metaDescription || excerpt;
    if (published !== undefined) updateData.published = published;

    if (errors.length > 0) {
      return NextResponse.json({ errors }, { status: 400 });
    }

    // Update post
    const updatedPost = await BlogPost.findByIdAndUpdate(
      post._id,
      updateData,
      { new: true, runValidators: true }
    ).populate('author', 'name email');

    return NextResponse.json({
      message: 'Post updated successfully',
      post: updatedPost,
    });
  } catch (error) {
    console.error('Update post error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE /api/posts/[slug] - Delete post (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await connectDB();
    const { slug } = await params;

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

    const post = await BlogPost.findOne({ slug });
    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    await BlogPost.findByIdAndDelete(post._id);

    return NextResponse.json({ message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
