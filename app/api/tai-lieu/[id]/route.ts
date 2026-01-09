import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { taiLieu } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { deleteFile } from '@/lib/blob';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/tai-lieu/[id] - Get single document
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [document] = await db.select().from(taiLieu).where(eq(taiLieu.id, id)).limit(1);

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    return NextResponse.json(document);
  } catch (error) {
    console.error('Error fetching document:', error);
    return NextResponse.json({ error: 'Failed to fetch document' }, { status: 500 });
  }
}

/**
 * DELETE /api/tai-lieu/[id] - Delete document
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    // Get document to get file URL
    const [document] = await db.select().from(taiLieu).where(eq(taiLieu.id, id)).limit(1);

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 });
    }

    // Delete from Vercel Blob
    if (document.fileUrl) {
      try {
        await deleteFile(document.fileUrl);
      } catch (blobError) {
        console.error('Error deleting from blob:', blobError);
        // Continue with database deletion even if blob deletion fails
      }
    }

    // Delete from database
    await db.delete(taiLieu).where(eq(taiLieu.id, id));

    return NextResponse.json({ message: 'Document deleted' });
  } catch (error) {
    console.error('Error deleting document:', error);
    return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 });
  }
}
