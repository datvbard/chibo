'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ReportCard } from '@/components/bao-cao/report-card';
import { DeleteReportDialog } from '@/components/bao-cao/delete-report-dialog';
import { useBaoCaoList, useDeleteBaoCao } from '@/hooks/use-bao-cao';
import { loaiBaoCaoLabels, LoaiBaoCao } from '@/lib/validations/bao-cao';
import { toast } from 'sonner';

/**
 * Report list page
 */
export default function BaoCaoPage() {
  const currentYear = new Date().getFullYear();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loaiBaoCao, setLoaiBaoCao] = useState<string | undefined>();
  const [nam, setNam] = useState<number | undefined>();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useBaoCaoList({ page, search, loaiBaoCao, nam });
  const deleteMutation = useDeleteBaoCao();

  const handleSearch = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  }, [searchInput]);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteMutation.mutateAsync(deleteId);
      toast.success('Đã xóa báo cáo');
      setDeleteId(null);
    } catch {
      toast.error('Không thể xóa báo cáo');
    }
  };

  // Generate year options
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Báo cáo</h1>
          <p className="text-muted-foreground">Quản lý báo cáo và văn bản</p>
        </div>
        <Button asChild>
          <Link href="/bao-cao/new">
            <Plus className="mr-2 h-4 w-4" />
            Tạo báo cáo
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row">
        <form onSubmit={handleSearch} className="flex flex-1 gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Tìm kiếm báo cáo..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button type="submit" variant="secondary">
            Tìm
          </Button>
        </form>

        <Select value={loaiBaoCao || ''} onValueChange={(v) => { setLoaiBaoCao(v || undefined); setPage(1); }}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Loại báo cáo" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Tất cả</SelectItem>
            {(Object.keys(loaiBaoCaoLabels) as LoaiBaoCao[]).map((key) => (
              <SelectItem key={key} value={key}>
                {loaiBaoCaoLabels[key]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={nam?.toString() || ''} onValueChange={(v) => { setNam(v ? parseInt(v) : undefined); setPage(1); }}>
          <SelectTrigger className="w-full sm:w-[120px]">
            <SelectValue placeholder="Năm" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Tất cả</SelectItem>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Report list */}
      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-muted-foreground">Đang tải...</p>
        </div>
      ) : data?.data.length === 0 ? (
        <div className="flex h-64 flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">Chưa có báo cáo nào</p>
          <Button asChild>
            <Link href="/bao-cao/new">Tạo báo cáo đầu tiên</Link>
          </Button>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data?.data.map((report) => (
              <ReportCard key={report.id} report={report} onDelete={setDeleteId} />
            ))}
          </div>

          {/* Pagination */}
          {data && data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Tổng: {data.pagination.total} báo cáo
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
      )}

      <DeleteReportDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && setDeleteId(null)}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
