import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { taiLieu, loaiTaiLieuEnum } from '@/db/schema';
import { eq, ilike, desc, sql } from 'drizzle-orm';

/**
 * GET /api/tai-lieu - List documents with search and filter
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '12');
    const search = searchParams.get('search') || '';
    const loaiTaiLieu = searchParams.get('loaiTaiLieu');

    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (search) {
      conditions.push(ilike(taiLieu.tenTaiLieu, `%${search}%`));
    }
    if (loaiTaiLieu && loaiTaiLieuEnum.enumValues.includes(loaiTaiLieu as typeof loaiTaiLieuEnum.enumValues[number])) {
      conditions.push(eq(taiLieu.loaiTaiLieu, loaiTaiLieu as typeof loaiTaiLieuEnum.enumValues[number]));
    }

    // Get total count
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(taiLieu)
      .where(conditions.length > 0 ? conditions[0] : undefined);

    // Get paginated results
    let query = db
      .select()
      .from(taiLieu)
      .orderBy(desc(taiLieu.createdAt))
      .limit(limit)
      .offset(offset);

    if (conditions.length > 0) {
      query = query.where(conditions[0]) as typeof query;
    }

    const documents = await query;

    return NextResponse.json({
      data: documents,
      pagination: {
        page,
        limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching documents:', error);
    return NextResponse.json({ error: 'Failed to fetch documents' }, { status: 500 });
  }
}
