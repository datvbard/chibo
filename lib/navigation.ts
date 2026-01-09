import { LayoutDashboard, Users, FileText, BarChart3, type LucideIcon } from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  description?: string;
}

/**
 * Main navigation items for sidebar
 */
export const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
    description: 'Tổng quan hệ thống',
  },
  {
    title: 'Đảng viên',
    href: '/dang-vien',
    icon: Users,
    description: 'Quản lý đảng viên',
  },
  {
    title: 'Tài liệu',
    href: '/tai-lieu',
    icon: FileText,
    description: 'Quản lý tài liệu',
  },
  {
    title: 'Báo cáo',
    href: '/bao-cao',
    icon: BarChart3,
    description: 'Báo cáo và thống kê',
  },
];
