import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';
import { db } from '@/db';
import { baoCao, loaiBaoCaoEnum, trangThaiBaoCaoEnum } from '@/db/schema';
import { baoCaoSchema } from '@/lib/validations/bao-cao';
import { eq, ilike, desc, sql } from 'drizzle-orm';

/**
 * GET /api/bao-cao - List reports with pagination and filters
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const search = searchParams.get('search') || '';
    const loaiBaoCaoParam = searchParams.get('loaiBaoCao');
    const nam = searchParams.get('nam');

    const offset = (page - 1) * limit;

    // Build where conditions
    const conditions = [];
    if (search) {
      conditions.push(ilike(baoCao.tieuDe, `%${search}%`));
    }
    if (loaiBaoCaoParam && loaiBaoCaoEnum.enumValues.includes(loaiBaoCaoParam as typeof loaiBaoCaoEnum.enumValues[number])) {
      conditions.push(eq(baoCao.loaiBaoCao, loaiBaoCaoParam as typeof loaiBaoCaoEnum.enumValues[number]));
    }
    if (nam) {
      conditions.push(eq(baoCao.nam, parseInt(nam)));
    }

    // Get total count
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(baoCao)
      .where(conditions.length > 0 ? conditions[0] : undefined);

    // Get paginated results
    let query = db
      .select()
      .from(baoCao)
      .orderBy(desc(baoCao.createdAt))
      .limit(limit)
      .offset(offset);

    if (conditions.length > 0) {
      query = query.where(conditions[0]) as typeof query;
    }

    const reports = await query;

    return NextResponse.json({
      data: reports,
      pagination: {
        page,
        limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching reports:', error);
    return NextResponse.json({ error: 'Failed to fetch reports' }, { status: 500 });
  }
}

/**
 * POST /api/bao-cao - Create new report
 */
export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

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
      .insert(baoCao)
      .values({
        tieuDe: data.tieuDe,
        loaiBaoCao: data.loaiBaoCao,
        noiDung: data.noiDung,
        kyBaoCao: data.kyBaoCao || null,
        nam: data.nam,
        trangThai: data.trangThai,
        createdBy: session.user.id,
      })
      .returning();

    return NextResponse.json(report, { status: 201 });
  } catch (error) {
    console.error('Error creating report:', error);
    return NextResponse.json({ error: 'Failed to create report' }, { status: 500 });
  }
}
