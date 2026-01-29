import { NextResponse, NextRequest } from 'next/server';
import { initializeIfNeeded, getAllMedia, insertMedia, deleteMedia } from '@/lib/server/db';
import { verifyToken } from '@/lib/server/auth';

// Ensure DB ready on first call
await initializeIfNeeded();

export async function GET() {
  try {
    const media = await getAllMedia();
    return NextResponse.json({ media });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.split(' ')[1];
    const user = verifyToken(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const contentType = req.headers.get('content-type') || '';
    
    // Handle multipart form data (binary files)
    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const file = formData.get('file') as File;
      const type = formData.get('type') as string;
      
      if (!file || !type) return NextResponse.json({ error: 'Missing file or type' }, { status: 400 });

      // Convert file to base64
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const base64 = buffer.toString('base64');
      const url = `data:${file.type};base64,${base64}`;

      let durationSeconds = null;
      if (type === 'video') {
        durationSeconds = parseInt(formData.get('duration') as string) || null;
        if (durationSeconds && durationSeconds > 30) {
          return NextResponse.json({ error: 'Video must be 30s or less' }, { status: 400 });
        }
      }

      const newMedia = await insertMedia({
        userId: user.id,
        type,
        url,
        fileKey: `${type}_${Date.now()}`,
        durationSeconds
      });
      return NextResponse.json({ media: newMedia }, { status: 201 });
    }
    
    // Handle JSON (old format - keep for backwards compatibility)
    const body = await req.json();
    const { type, url, file_key, duration_seconds } = body;
    if (!type || !url || !file_key) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
    if (type === 'video' && duration_seconds > 30) return NextResponse.json({ error: 'Video must be 30s or less' }, { status: 400 });

    const newMedia = await insertMedia({ userId: user.id, type, url, fileKey: file_key, durationSeconds: duration_seconds });
    return NextResponse.json({ media: newMedia }, { status: 201 });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || '';
    const token = authHeader.split(' ')[1];
    const user = verifyToken(token);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const { id } = body;
    if (!id) return NextResponse.json({ error: 'Missing id' }, { status: 400 });

    const success = await deleteMedia(id);
    if (!success) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    return NextResponse.json({ success: true });
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : 'Server error';
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
