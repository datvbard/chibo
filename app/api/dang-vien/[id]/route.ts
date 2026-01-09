import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { dangVien } from '@/db/schema';
import { dangVienSchema } from '@/lib/validations/dang-vien';
import { eq, and, ne } from 'drizzle-orm';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/dang-vien/[id] - Get single member
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [member] = await db.select().from(dangVien).where(eq(dangVien.id, id)).limit(1);

    if (!member) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    return NextResponse.json(member);
  } catch (error) {
    console.error('Error fetching member:', error);
    return NextResponse.json({ error: 'Failed to fetch member' }, { status: 500 });
  }
}

/**
 * PUT /api/dang-vien/[id] - Update member
 */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();
    const data = dangVienSchema.parse(body);

    // Check if member exists
    const [existing] = await db.select().from(dangVien).where(eq(dangVien.id, id)).limit(1);
    if (!existing) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    // Check for duplicate card number (excluding current member)
    const [duplicate] = await db
      .select()
      .from(dangVien)
      .where(and(eq(dangVien.soTheDang, data.soTheDang), ne(dangVien.id, id)))
      .limit(1);

    if (duplicate) {
      return NextResponse.json({ error: 'Số thẻ đảng đã tồn tại' }, { status: 400 });
    }

    const [member] = await db
      .update(dangVien)
      .set({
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
        updatedAt: new Date(),
      })
      .where(eq(dangVien.id, id))
      .returning();

    return NextResponse.json(member);
  } catch (error) {
    console.error('Error updating member:', error);
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to update member' }, { status: 500 });
  }
}

/**
 * DELETE /api/dang-vien/[id] - Soft delete member
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;

    const [member] = await db
      .update(dangVien)
      .set({
        trangThai: 'ra_khoi_dang',
        updatedAt: new Date(),
      })
      .where(eq(dangVien.id, id))
      .returning();

    if (!member) {
      return NextResponse.json({ error: 'Member not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Member deleted' });
  } catch (error) {
    console.error('Error deleting member:', error);
    return NextResponse.json({ error: 'Failed to delete member' }, { status: 500 });
  }
}
