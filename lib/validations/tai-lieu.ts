import { z } from 'zod';

/**
 * Document category enum
 */
export const loaiTaiLieuEnum = z.enum([
  'nghi_quyet',
  'bien_ban',
  'bao_cao',
  'ke_hoach',
  'cong_van',
  'khac',
]);
export type LoaiTaiLieu = z.infer<typeof loaiTaiLieuEnum>;

export const loaiTaiLieuLabels: Record<LoaiTaiLieu, string> = {
  nghi_quyet: 'Nghị quyết',
  bien_ban: 'Biên bản',
  bao_cao: 'Báo cáo',
  ke_hoach: 'Kế hoạch',
  cong_van: 'Công văn',
  khac: 'Khác',
};

/**
 * Document create/update schema
 */
export const taiLieuSchema = z.object({
  tenTaiLieu: z.string().min(1, 'Vui lòng nhập tên tài liệu').max(200),
  loaiTaiLieu: loaiTaiLieuEnum,
  moTa: z.string().optional(),
});

export type TaiLieuInput = z.infer<typeof taiLieuSchema>;

/**
 * Allowed file types
 */
export const ALLOWED_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
];

export const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];

/**
 * Max file size (10MB)
 */
export const MAX_FILE_SIZE = 10 * 1024 * 1024;

/**
 * Validate file type
 */
export function isValidFileType(file: File): boolean {
  return ALLOWED_MIME_TYPES.includes(file.type);
}

/**
 * Validate file size
 */
export function isValidFileSize(file: File): boolean {
  return file.size <= MAX_FILE_SIZE;
}
