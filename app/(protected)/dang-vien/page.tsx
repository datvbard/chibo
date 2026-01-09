'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MemberTable } from '@/components/dang-vien/member-table';
import { MemberFilters } from '@/components/dang-vien/member-filters';
import { DeleteMemberDialog } from '@/components/dang-vien/delete-member-dialog';
import { useDangVienList, useDeleteDangVien } from '@/hooks/use-dang-vien';
import { toast } from 'sonner';

/**
 * Party member list page
 */
export default function DangVienPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useDangVienList({ page, search, trangThai: status });
  const deleteMutation = useDeleteDangVien();

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, []);

  const handleStatusChange = useCallback((value: string | undefined) => {
    setStatus(value);
    setPage(1);
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success('Đã xóa đảng viên');
      setDeleteId(null);
    } catch {
      toast.error('Không thể xóa đảng viên');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Đảng viên</h1>
          <p className="text-muted-foreground">Quản lý danh sách đảng viên trong chi bộ</p>
        </div>
        <Button asChild>
          <Link href="/dang-vien/new">
            <Plus className="mr-2 h-4 w-4" />
            Thêm đảng viên
          </Link>
        </Button>
      </div>

      <MemberFilters
        search={search}
        status={status}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
      />

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      ) : data ? (
        <MemberTable
          data={data.data}
          pagination={data.pagination}
          onPageChange={setPage}
          onDelete={setDeleteId}
        />
      ) : null}

      <DeleteMemberDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
