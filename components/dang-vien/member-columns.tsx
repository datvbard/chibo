'use client';

import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, Pencil, Trash2, Eye } from 'lucide-react';
import Link from 'next/link';
import { DangVien } from '@/db/schema';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { trangThaiLabels, gioiTinhLabels } from '@/lib/validations/dang-vien';

interface ColumnOptions {
  onDelete: (id: string) => void;
}

/**
 * Column definitions for member table
 */
export function getMemberColumns({ onDelete }: ColumnOptions): ColumnDef<DangVien>[] {
  return [
    {
      accessorKey: 'hoTen',
      header: 'Họ tên',
      cell: ({ row }) => (
        <Link href={`/dang-vien/${row.original.id}`} className="font-medium hover:underline">
          {row.getValue('hoTen')}
        </Link>
      ),
    },
    {
      accessorKey: 'soTheDang',
      header: 'Số thẻ đảng',
    },
    {
      accessorKey: 'gioiTinh',
      header: 'Giới tính',
      cell: ({ row }) => gioiTinhLabels[row.getValue('gioiTinh') as keyof typeof gioiTinhLabels],
    },
    {
      accessorKey: 'ngayVaoDang',
      header: 'Ngày vào Đảng',
      cell: ({ row }) => {
        const date = row.getValue('ngayVaoDang') as string;
        return date ? new Date(date).toLocaleDateString('vi-VN') : '-';
      },
    },
    {
      accessorKey: 'chucVu',
      header: 'Chức vụ',
      cell: ({ row }) => row.getValue('chucVu') || '-',
    },
    {
      accessorKey: 'trangThai',
      header: 'Trạng thái',
      cell: ({ row }) => {
        const status = row.getValue('trangThai') as keyof typeof trangThaiLabels;
        const variant = status === 'dang_sinh_hoat' ? 'default' : 'secondary';
        return <Badge variant={variant}>{trangThaiLabels[status]}</Badge>;
      },
    },
    {
      id: 'actions',
      cell: ({ row }) => {
        const member = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Mở menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/dang-vien/${member.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  Xem chi tiết
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/dang-vien/${member.id}/edit`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Chỉnh sửa
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(member.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];
}
