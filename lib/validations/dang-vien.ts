import { z } from 'zod';

/**
 * Party member status enum
 */
export const trangThaiEnum = z.enum(['dang_sinh_hoat', 'chuyen_di', 'qua_doi', 'ra_khoi_dang']);
export type TrangThai = z.infer<typeof trangThaiEnum>;

export const trangThaiLabels: Record<TrangThai, string> = {
  dang_sinh_hoat: 'Đang sinh hoạt',
  chuyen_di: 'Chuyển đi',
  qua_doi: 'Qua đời',
  ra_khoi_dang: 'Ra khỏi Đảng',
};

/**
 * Gender enum
 */
export const gioiTinhEnum = z.enum(['nam', 'nu']);
export type GioiTinh = z.infer<typeof gioiTinhEnum>;

export const gioiTinhLabels: Record<GioiTinh, string> = {
  nam: 'Nam',
  nu: 'Nữ',
};

/**
 * Party member create/update schema
 */
export const dangVienSchema = z.object({
  hoTen: z.string().min(2, 'Họ tên phải có ít nhất 2 ký tự').max(100),
  ngaySinh: z.string().min(1, 'Vui lòng chọn ngày sinh'),
  gioiTinh: gioiTinhEnum,
  soTheDang: z.string().min(1, 'Vui lòng nhập số thẻ đảng').max(20),
  ngayVaoDang: z.string().min(1, 'Vui lòng chọn ngày vào Đảng'),
  ngayChinhThuc: z.string().optional(),
  chucVu: z.string().optional(),
  trinhDoHocVan: z.string().optional(),
  ngheNghiep: z.string().optional(),
  donViCongTac: z.string().optional(),
  diaChi: z.string().optional(),
  soDienThoai: z.string().optional(),
  email: z.string().email('Email không hợp lệ').optional().or(z.literal('')),
  trangThai: trangThaiEnum,
  ghiChu: z.string().optional(),
});

export type DangVienInput = z.infer<typeof dangVienSchema>;

/**
 * Party fee schema
 */
export const dangPhiSchema = z.object({
  dangVienId: z.string().uuid(),
  thang: z.number().min(1).max(12),
  nam: z.number().min(2000).max(2100),
  soTien: z.number().positive('Số tiền phải lớn hơn 0'),
  ngayDong: z.string().min(1, 'Vui lòng chọn ngày đóng'),
  ghiChu: z.string().optional(),
});

export type DangPhiInput = z.infer<typeof dangPhiSchema>;

/**
 * Search params schema
 */
export const searchParamsSchema = z.object({
  page: z.coerce.number().default(1),
  limit: z.coerce.number().default(10),
  search: z.string().optional(),
  trangThai: trangThaiEnum.optional(),
});
