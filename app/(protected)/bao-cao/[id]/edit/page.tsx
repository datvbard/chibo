'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ReportForm } from '@/components/bao-cao/report-form';
import { useBaoCao, useUpdateBaoCao } from '@/hooks/use-bao-cao';
import { BaoCaoInput } from '@/lib/validations/bao-cao';
import { toast } from 'sonner';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * Edit report page
 */
export default function EditReportPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: report, isLoading } = useBaoCao(id);
  const updateMutation = useUpdateBaoCao();

  const handleSubmit = async (data: BaoCaoInput) => {
    try {
      await updateMutation.mutateAsync({ id, data });
      toast.success('Đã cập nhật báo cáo');
      router.push(`/bao-cao/${id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Không thể cập nhật báo cáo');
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

  const defaultValues: Partial<BaoCaoInput> = {
    tieuDe: report.tieuDe,
    loaiBaoCao: report.loaiBaoCao as BaoCaoInput['loaiBaoCao'],
    noiDung: report.noiDung || '',
    kyBaoCao: report.kyBaoCao || '',
    nam: report.nam ?? new Date().getFullYear(),
    trangThai: report.trangThai as BaoCaoInput['trangThai'],
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/bao-cao/${id}`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Chỉnh sửa báo cáo</h1>
          <p className="text-muted-foreground">{report.tieuDe}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin báo cáo</CardTitle>
          <CardDescription>Cập nhật nội dung báo cáo</CardDescription>
        </CardHeader>
        <CardContent>
          <ReportForm
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            isLoading={updateMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}
