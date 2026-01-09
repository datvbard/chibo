import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { dangVien } from '@/db/schema';
import { dangVienSchema, searchParamsSchema } from '@/lib/validations/dang-vien';
import { eq, ilike, or, sql, desc } from 'drizzle-orm';

/**
 * GET /api/dang-vien - List members with pagination and search
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const params = searchParamsSchema.parse({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
      search: searchParams.get('search'),
      trangThai: searchParams.get('trangThai'),
    });

    const offset = (params.page - 1) * params.limit;

    // Build where conditions
    const conditions = [];
    if (params.search) {
      conditions.push(
        or(
          ilike(dangVien.hoTen, `%${params.search}%`),
          ilike(dangVien.soTheDang, `%${params.search}%`)
        )
      );
    }
    if (params.trangThai) {
      conditions.push(eq(dangVien.trangThai, params.trangThai));
    }

    // Get total count
    const [{ count }] = await db
      .select({ count: sql<number>`count(*)` })
      .from(dangVien)
      .where(conditions.length > 0 ? sql`${conditions[0]}` : undefined);

    // Get paginated results
    let query = db.select().from(dangVien).orderBy(desc(dangVien.createdAt)).limit(params.limit).offset(offset);

    if (conditions.length > 0) {
      query = query.where(conditions[0]) as typeof query;
    }

    const members = await query;

    return NextResponse.json({
      data: members,
      pagination: {
        page: params.page,
        limit: params.limit,
        total: Number(count),
        totalPages: Math.ceil(Number(count) / params.limit),
      },
    });
  } catch (error) {
    console.error('Error fetching members:', error);
    return NextResponse.json({ error: 'Failed to fetch members' }, { status: 500 });
  }
}

/**
 * POST /api/dang-vien - Create new member
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const data = dangVienSchema.parse(body);

    // Check for duplicate card number
    const existing = await db
      .select()
      .from(dangVien)
      .where(eq(dangVien.soTheDang, data.soTheDang))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({ error: 'Số thẻ đảng đã tồn tại' }, { status: 400 });
    }

    const [member] = await db
      .insert(dangVien)
      .values({
        hoTen: data.hoTen,
        ngaySinh: data.ngaySinh,
        gioiTinh: data.gioiTinh,
        soTheDang: data.soTheDang,
        ngayVaoDang: data.ngayVaoDang,
        ngayChinhThuc: data.ngayChinhThuc || null,
        chucVu: data.chucVu || null,
        trinhDoHocVan: data.trinhDoHocVan || null,
        ngheNghiep: data.ngheNghiep || null,
        donViCongTac: data.donViCongTac || null,
        diaChi: data.diaChi || null,
        soDienThoai: data.soDienThoai || null,
        email: data.email || null,
        trangThai: data.trangThai,
        ghiChu: data.ghiChu || null,
      })
      .returning();

    return NextResponse.json(member, { status: 201 });
  } catch (error) {
    console.error('Error creating member:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to create member' }, { status: 500 });
  }
}
