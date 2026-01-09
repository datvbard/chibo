import { z } from 'zod';

/**
 * Report type enum
 */
export const loaiBaoCaoEnum = z.enum([
  'bao_cao_thang',
  'bao_cao_quy',
  'bao_cao_nam',
  'nghi_quyet',
  'bien_ban',
  'ke_hoach',
]);
export type LoaiBaoCao = z.infer<typeof loaiBaoCaoEnum>;

export const loaiBaoCaoLabels: Record<LoaiBaoCao, string> = {
  bao_cao_thang: 'Báo cáo tháng',
  bao_cao_quy: 'Báo cáo quý',
  bao_cao_nam: 'Báo cáo năm',
  nghi_quyet: 'Nghị quyết',
  bien_ban: 'Biên bản họp',
  ke_hoach: 'Kế hoạch',
};

/**
 * Report status enum
 */
export const trangThaiBaoCaoEnum = z.enum(['nhap', 'hoan_thanh', 'da_luu_tru']);
export type TrangThaiBaoCao = z.infer<typeof trangThaiBaoCaoEnum>;

export const trangThaiBaoCaoLabels: Record<TrangThaiBaoCao, string> = {
  nhap: 'Nháp',
  hoan_thanh: 'Hoàn thành',
  da_luu_tru: 'Đã lưu trữ',
};

/**
 * Report create/update schema
 */
export const baoCaoSchema = z.object({
  tieuDe: z.string().min(1, 'Vui lòng nhập tiêu đề').max(200),
  loaiBaoCao: loaiBaoCaoEnum,
  noiDung: z.string().min(1, 'Vui lòng nhập nội dung'),
  kyBaoCao: z.string().optional(),
  nam: z.number().int().min(2000).max(2100),
  trangThai: trangThaiBaoCaoEnum,
});

export type BaoCaoInput = z.infer<typeof baoCaoSchema>;
