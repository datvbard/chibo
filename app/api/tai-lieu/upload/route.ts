import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { db } from '@/db';
import { taiLieu, loaiTaiLieuEnum } from '@/db/schema';
import { uploadFile } from '@/lib/blob';
import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE, taiLieuSchema } from '@/lib/validations/tai-lieu';

/**
 * POST /api/tai-lieu/upload - Upload document
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const tenTaiLieu = formData.get('tenTaiLieu') as string;
    const loaiTaiLieu = formData.get('loaiTaiLieu') as string;
    const moTa = formData.get('moTa') as string;

    // Validate file presence
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Loại file không được hỗ trợ. Vui lòng upload PDF, Word, hoặc hình ảnh.' },
        { status: 400 }
      );
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File quá lớn. Kích thước tối đa là 10MB.' },
        { status: 413 }
      );
    }

    // Validate metadata
    const metadataValidation = taiLieuSchema.safeParse({ tenTaiLieu, loaiTaiLieu, moTa });
    if (!metadataValidation.success) {
      return NextResponse.json(
        { error: metadataValidation.error.issues[0].message },
        { status: 400 }
      );
    }

    // Upload to Vercel Blob
    const blob = await uploadFile(file, 'tai-lieu');

    // Save metadata to database
    const [document] = await db
      .insert(taiLieu)
      .values({
        tenTaiLieu,
        loaiTaiLieu: loaiTaiLieu as typeof loaiTaiLieuEnum.enumValues[number],
        moTa: moTa || null,
        fileUrl: blob.url,
        fileName: file.name,
        fileSize: file.size,
        mimeType: file.type,
        uploadedBy: session.user.id,
      })
      .returning();

    return NextResponse.json(document, { status: 201 });
  } catch (error) {
    console.error('Error uploading document:', error);
    return NextResponse.json({ error: 'Failed to upload document' }, { status: 500 });
  }
}
