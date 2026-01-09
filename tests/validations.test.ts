import { describe, it, expect } from 'vitest';
import { dangVienSchema } from '@/lib/validations/dang-vien';
import { taiLieuSchema } from '@/lib/validations/tai-lieu';
import { baoCaoSchema, loaiBaoCaoLabels, trangThaiBaoCaoLabels } from '@/lib/validations/bao-cao';

describe('Đảng viên validation', () => {
  it('should validate a valid member', () => {
    const validMember = {
      hoTen: 'Nguyễn Văn A',
      ngaySinh: '1990-01-15',
      gioiTinh: 'nam' as const,
      soTheDang: '12345678',
      ngayVaoDang: '2015-06-01',
      ngayChinhThuc: '2016-06-01',
      chucVu: 'Đảng viên',
      trangThai: 'dang_sinh_hoat' as const,
    };

    const result = dangVienSchema.safeParse(validMember);
    expect(result.success).toBe(true);
  });

  it('should reject empty soTheDang', () => {
    const invalidMember = {
      hoTen: 'Nguyễn Văn A',
      ngaySinh: '1990-01-15',
      gioiTinh: 'nam',
      soTheDang: '', // Empty
      ngayVaoDang: '2015-06-01',
      trangThai: 'dang_sinh_hoat',
    };

    const result = dangVienSchema.safeParse(invalidMember);
    expect(result.success).toBe(false);
  });

  it('should require hoTen', () => {
    const noName = {
      ngaySinh: '1990-01-15',
      gioiTinh: 'nam',
      soTheDang: '12345678',
      ngayVaoDang: '2015-06-01',
      trangThai: 'dang_sinh_hoat',
    };

    const result = dangVienSchema.safeParse(noName);
    expect(result.success).toBe(false);
  });
});

describe('Tài liệu validation', () => {
  it('should validate a valid document', () => {
    const validDoc = {
      tenTaiLieu: 'Nghị quyết số 01/2025',
      loaiTaiLieu: 'nghi_quyet' as const,
      moTa: 'Nghị quyết về công tác đảng năm 2025',
    };

    const result = taiLieuSchema.safeParse(validDoc);
    expect(result.success).toBe(true);
  });

  it('should require tenTaiLieu', () => {
    const noTitle = {
      loaiTaiLieu: 'nghi_quyet',
    };

    const result = taiLieuSchema.safeParse(noTitle);
    expect(result.success).toBe(false);
  });
});

describe('Báo cáo validation', () => {
  it('should validate a valid report', () => {
    const validReport = {
      tieuDe: 'Báo cáo tháng 1/2025',
      loaiBaoCao: 'bao_cao_thang' as const,
      noiDung: 'Nội dung báo cáo chi tiết...',
      kyBaoCao: 'Tháng 1',
      nam: 2025,
      trangThai: 'nhap' as const,
    };

    const result = baoCaoSchema.safeParse(validReport);
    expect(result.success).toBe(true);
  });

  it('should reject invalid year', () => {
    const invalidYear = {
      tieuDe: 'Báo cáo',
      loaiBaoCao: 'bao_cao_thang',
      noiDung: 'Nội dung',
      nam: 1999, // Too old
      trangThai: 'nhap',
    };

    const result = baoCaoSchema.safeParse(invalidYear);
    expect(result.success).toBe(false);
  });

  it('should have correct labels', () => {
    expect(loaiBaoCaoLabels.bao_cao_thang).toBe('Báo cáo tháng');
    expect(loaiBaoCaoLabels.nghi_quyet).toBe('Nghị quyết');
    expect(trangThaiBaoCaoLabels.nhap).toBe('Nháp');
    expect(trangThaiBaoCaoLabels.hoan_thanh).toBe('Hoàn thành');
  });
});
