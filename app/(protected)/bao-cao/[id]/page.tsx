'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Pencil, Trash2, Download, FileText, Calendar, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DeleteReportDialog } from '@/components/bao-cao/delete-report-dialog';
import { useBaoCao, useDeleteBaoCao } from '@/hooks/use-bao-cao';
import { loaiBaoCaoLabels, trangThaiBaoCaoLabels } from '@/lib/validations/bao-cao';
import { toast } from 'sonner';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * Report detail page
 */
export default function ReportDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: report, isLoading } = useBaoCao(id);
  const deleteMutation = useDeleteBaoCao();
  const [showDelete, setShowDelete] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Đã xóa báo cáo');
      router.push('/bao-cao');
    } catch {
      toast.error('Không thể xóa báo cáo');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Đang tải...</p>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Không tìm thấy báo cáo</p>
        <Button asChild>
          <Link href="/bao-cao">Quay lại danh sách</Link>
        </Button>
      </div>
    );
  }

  const statusVariant = {
    nhap: 'secondary',
    hoan_thanh: 'default',
    da_luu_tru: 'outline',
  }[report.trangThai ?? 'nhap'] as 'secondary' | 'default' | 'outline';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/bao-cao">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{report.tieuDe}</h1>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>{loaiBaoCaoLabels[report.loaiBaoCao as keyof typeof loaiBaoCaoLabels]}</span>
              <span>•</span>
              <span>{report.nam}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/bao-cao/${id}/edit`}>
              <Pencil className="mr-2 h-4 w-4" />
              Chỉnh sửa
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <a href={`/api/bao-cao/${id}/export/word`} download>
              <Download className="mr-2 h-4 w-4" />
              Tải Word
            </a>
          </Button>
          <Button variant="destructive" onClick={() => setShowDelete(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Xóa
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Content */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Nội dung báo cáo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-wrap font-mono text-sm">{report.noiDung}</div>
          </CardContent>
        </Card>

        {/* Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thông tin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Tag className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Trạng thái</p>
                <Badge variant={statusVariant}>
                  {trangThaiBaoCaoLabels[report.trangThai as keyof typeof trangThaiBaoCaoLabels]}
                </Badge>
              </div>
            </div>
            <Separator />
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Loại báo cáo</p>
                <p className="text-sm text-muted-foreground">
                  {loaiBaoCaoLabels[report.loaiBaoCao as keyof typeof loaiBaoCaoLabels]}
                </p>
              </div>
            </div>
            {report.kyBaoCao && (
              <>
                <Separator />
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Kỳ báo cáo</p>
                    <p className="text-sm text-muted-foreground">{report.kyBaoCao}</p>
                  </div>
                </div>
              </>
            )}
            <Separator />
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Ngày tạo</p>
                <p className="text-sm text-muted-foreground">
                  {report.createdAt ? new Date(report.createdAt).toLocaleDateString('vi-VN') : '-'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <DeleteReportDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
