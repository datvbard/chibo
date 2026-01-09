import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { baoCao } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { generateWord } from '@/lib/word-generator';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/bao-cao/[id]/export/word - Export report as Word document
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [report] = await db.select().from(baoCao).where(eq(baoCao.id, id)).limit(1);

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    const buffer = await generateWord({
      tieuDe: report.tieuDe,
      noiDung: report.noiDung || '',
      kyBaoCao: report.kyBaoCao ?? undefined,
      nam: report.nam ?? new Date().getFullYear(),
      createdAt: report.createdAt,
    });

    // Create safe filename
    const safeFilename = report.tieuDe
      .replace(/[^a-zA-Z0-9\u00C0-\u1EF9\s-]/g, '')
      .replace(/\s+/g, '_')
      .substring(0, 50);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': `attachment; filename="${safeFilename}.docx"`,
      },
    });
  } catch (error) {
    console.error('Error exporting report:', error);
    return NextResponse.json({ error: 'Failed to export report' }, { status: 500 });
  }
}
