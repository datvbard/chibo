import {
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  date,
  integer,
  decimal,
  pgEnum,
  boolean,
} from 'drizzle-orm/pg-core';

// Enums
export const gioiTinhEnum = pgEnum('gioi_tinh', ['nam', 'nu']);
export const trangThaiDangVienEnum = pgEnum('trang_thai_dang_vien', [
  'dang_sinh_hoat',
  'chuyen_di',
  'qua_doi',
  'ra_khoi_dang',
]);
export const loaiTaiLieuEnum = pgEnum('loai_tai_lieu', [
  'nghi_quyet',
  'bien_ban',
  'bao_cao',
  'ke_hoach',
  'cong_van',
  'khac',
]);
export const loaiBaoCaoEnum = pgEnum('loai_bao_cao', [
  'bao_cao_thang',
  'bao_cao_quy',
  'bao_cao_nam',
  'nghi_quyet',
  'bien_ban',
  'ke_hoach',
]);
export const trangThaiBaoCaoEnum = pgEnum('trang_thai_bao_cao', [
  'nhap',
  'hoan_thanh',
  'da_luu_tru',
]);

// Better Auth tables - managed by Better Auth but defined here for reference
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  name: varchar('name', { length: 255 }),
  emailVerified: boolean('email_verified').default(false),
  image: text('image'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const sessions = pgTable('sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  token: text('token').unique().notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  ipAddress: varchar('ip_address', { length: 45 }),
  userAgent: text('user_agent'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const accounts = pgTable('accounts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  accountId: text('account_id').notNull(),
  providerId: text('provider_id').notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const verifications = pgTable('verifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

// Custom tables for Chi bo management
export const dangVien = pgTable('dang_vien', {
  id: uuid('id').primaryKey().defaultRandom(),
  hoTen: varchar('ho_ten', { length: 100 }).notNull(),
  ngaySinh: date('ngay_sinh'),
  gioiTinh: gioiTinhEnum('gioi_tinh'),
  soTheDang: varchar('so_the_dang', { length: 20 }).unique(),
  ngayVaoDang: date('ngay_vao_dang'),
  ngayChinhThuc: date('ngay_chinh_thuc'),
  chucVu: varchar('chuc_vu', { length: 50 }),
  trinhDoHocVan: varchar('trinh_do_hoc_van', { length: 50 }),
  ngheNghiep: varchar('nghe_nghiep', { length: 100 }),
  donViCongTac: varchar('don_vi_cong_tac', { length: 200 }),
  diaChi: text('dia_chi'),
  soDienThoai: varchar('so_dien_thoai', { length: 15 }),
  email: varchar('email', { length: 100 }),
  trangThai: trangThaiDangVienEnum('trang_thai').default('dang_sinh_hoat'),
  ghiChu: text('ghi_chu'),
  isDeleted: boolean('is_deleted').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const taiLieu = pgTable('tai_lieu', {
  id: uuid('id').primaryKey().defaultRandom(),
  tenTaiLieu: varchar('ten_tai_lieu', { length: 200 }).notNull(),
  loaiTaiLieu: loaiTaiLieuEnum('loai_tai_lieu').notNull(),
  moTa: text('mo_ta'),
  fileUrl: text('file_url').notNull(),
  fileName: varchar('file_name', { length: 200 }).notNull(),
  fileSize: integer('file_size'),
  mimeType: varchar('mime_type', { length: 50 }),
  uploadedBy: uuid('uploaded_by').references(() => users.id),
  isDeleted: boolean('is_deleted').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const baoCao = pgTable('bao_cao', {
  id: uuid('id').primaryKey().defaultRandom(),
  tieuDe: varchar('tieu_de', { length: 200 }).notNull(),
  loaiBaoCao: loaiBaoCaoEnum('loai_bao_cao').notNull(),
  noiDung: text('noi_dung'),
  fileUrl: text('file_url'),
  kyBaoCao: varchar('ky_bao_cao', { length: 50 }),
  nam: integer('nam'),
  trangThai: trangThaiBaoCaoEnum('trang_thai').default('nhap'),
  createdBy: uuid('created_by').references(() => users.id),
  isDeleted: boolean('is_deleted').default(false),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const sinhHoatDang = pgTable('sinh_hoat_dang', {
  id: uuid('id').primaryKey().defaultRandom(),
  tieuDe: varchar('tieu_de', { length: 200 }).notNull(),
  ngaySinhHoat: date('ngay_sinh_hoat').notNull(),
  diaDiem: varchar('dia_diem', { length: 200 }),
  noiDung: text('noi_dung'),
  soDangVienThamGia: integer('so_dang_vien_tham_gia'),
  ghiChu: text('ghi_chu'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const dongDangPhi = pgTable('dong_dang_phi', {
  id: uuid('id').primaryKey().defaultRandom(),
  dangVienId: uuid('dang_vien_id')
    .references(() => dangVien.id)
    .notNull(),
  thang: integer('thang').notNull(),
  nam: integer('nam').notNull(),
  soTien: decimal('so_tien', { precision: 10, scale: 2 }).notNull(),
  ngayDong: date('ngay_dong'),
  nguoiThu: uuid('nguoi_thu').references(() => users.id),
  ghiChu: text('ghi_chu'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Type exports for use in application
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type DangVien = typeof dangVien.$inferSelect;
export type NewDangVien = typeof dangVien.$inferInsert;
export type TaiLieu = typeof taiLieu.$inferSelect;
export type NewTaiLieu = typeof taiLieu.$inferInsert;
export type BaoCao = typeof baoCao.$inferSelect;
export type NewBaoCao = typeof baoCao.$inferInsert;
export type SinhHoatDang = typeof sinhHoatDang.$inferSelect;
export type NewSinhHoatDang = typeof sinhHoatDang.$inferInsert;
export type DongDangPhi = typeof dongDangPhi.$inferSelect;
export type NewDongDangPhi = typeof dongDangPhi.$inferInsert;
