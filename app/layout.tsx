import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hệ thống Quản lý Chi bộ',
  description: 'Hệ thống quản lý chi bộ Đảng - Quản lý đảng viên, tài liệu và báo cáo',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
      <Toaster />
    </html>
  );
}
