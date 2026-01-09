'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FileGrid } from '@/components/tai-lieu/file-grid';
import { CategoryFilter } from '@/components/tai-lieu/category-filter';
import { DeleteFileDialog } from '@/components/tai-lieu/delete-file-dialog';
import { useTaiLieuList, useDeleteTaiLieu } from '@/hooks/use-tai-lieu';
import { toast } from 'sonner';

/**
 * Document browser page
 */
export default function TaiLieuPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [category, setCategory] = useState<string | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useTaiLieuList({ page, search, loaiTaiLieu: category });
  const deleteMutation = useDeleteTaiLieu();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  }, [searchInput]);

  const handleCategoryChange = useCallback((value: string | undefined) => {
    setCategory(value);
    setPage(1);
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success('Đã xóa tài liệu');
      setDeleteId(null);
    } catch {
      toast.error('Không thể xóa tài liệu');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Tài liệu</h1>
          <p className="text-muted-foreground">Quản lý tài liệu của chi bộ</p>
        </div>
        <Button asChild>
          <Link href="/tai-lieu/upload">
            <Plus className="mr-2 h-4 w-4" />
            Upload tài liệu
          </Link>
        </Button>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Tìm kiếm tài liệu..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="pl-9"
          />
        </div>
        <Button type="submit" variant="secondary">
          Tìm kiếm
        </Button>
      </form>

      {/* Category filter */}
      <CategoryFilter selected={category} onChange={handleCategoryChange} />

      {/* File grid */}
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      ) : data ? (
        <>
          <FileGrid documents={data.data} onDelete={setDeleteId} />

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Tổng: {data.pagination.total} tài liệu
              </p>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                >
                  Trước
                </Button>
                <span className="flex items-center px-2 text-sm">
                  Trang {page} / {data.pagination.totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setPage(page + 1)}
                  disabled={page >= data.pagination.totalPages}
                >
                  Sau
                </Button>
              </div>
            </div>
          )}
        </>
      ) : null}

      <DeleteFileDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
