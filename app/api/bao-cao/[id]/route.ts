import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { baoCao } from '@/db/schema';
import { baoCaoSchema } from '@/lib/validations/bao-cao';
import { eq } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/bao-cao/[id] - Get single report
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [report] = await db.select().from(baoCao).where(eq(baoCao.id, id)).limit(1);

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error('Error fetching report:', error);
    return NextResponse.json({ error: 'Failed to fetch report' }, { status: 500 });
  }
}

/**
 * PUT /api/bao-cao/[id] - Update report
 */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const validation = baoCaoSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: validation.error.issues[0].message },
        { status: 400 }
      );
    }

    const data = validation.data;

    const [report] = await db
      .update(baoCao)
      .set({
        tieuDe: data.tieuDe,
        loaiBaoCao: data.loaiBaoCao,
        noiDung: data.noiDung,
        kyBaoCao: data.kyBaoCao || null,
        nam: data.nam,
        trangThai: data.trangThai,
        updatedAt: new Date(),
      })
      .where(eq(baoCao.id, id))
      .returning();

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    return NextResponse.json(report);
  } catch (error) {
    console.error('Error updating report:', error);
    return NextResponse.json({ error: 'Failed to update report' }, { status: 500 });
  }
}

/**
 * DELETE /api/bao-cao/[id] - Delete report
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [report] = await db.delete(baoCao).where(eq(baoCao.id, id)).returning();

    if (!report) {
      return NextResponse.json({ error: 'Report not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Report deleted' });
  } catch (error) {
    console.error('Error deleting report:', error);
    return NextResponse.json({ error: 'Failed to delete report' }, { status: 500 });
  }
}
