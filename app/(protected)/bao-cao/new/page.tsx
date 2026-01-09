'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ReportForm } from '@/components/bao-cao/report-form';
import { TemplateSelector } from '@/components/bao-cao/template-selector';
import { useCreateBaoCao } from '@/hooks/use-bao-cao';
import { BaoCaoInput } from '@/lib/validations/bao-cao';
import { ReportTemplate, generateContentFromTemplate } from '@/lib/templates';
import { toast } from 'sonner';

/**
 * Create new report page
 */
export default function NewReportPage() {
  const router = useRouter();
  const createMutation = useCreateBaoCao();
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);

  const handleSelectTemplate = (template: ReportTemplate) => {
    setSelectedTemplate(template);
  };

  const handleSubmit = async (data: BaoCaoInput) => {
    try {
      await createMutation.mutateAsync(data);
      toast.success('Đã tạo báo cáo mới');
      router.push('/bao-cao');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Không thể tạo báo cáo');
    }
  };

  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  // Generate default values from template
  const defaultValues: Partial<BaoCaoInput> | undefined = selectedTemplate
    ? {
        tieuDe: selectedTemplate.titleTemplate
          .replace('{thang}', currentMonth.toString())
          .replace('{nam}', currentYear.toString())
          .replace('{quy}', Math.ceil(currentMonth / 3).toString())
          .replace('{so}', '01')
          .replace('{kyBaoCao}', ''),
        loaiBaoCao: selectedTemplate.id,
        noiDung: generateContentFromTemplate(selectedTemplate),
        nam: currentYear,
        kyBaoCao: `Tháng ${currentMonth}`,
        trangThai: 'nhap',
      }
    : undefined;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/bao-cao">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Tạo báo cáo mới</h1>
          <p className="text-muted-foreground">
            {selectedTemplate ? selectedTemplate.name : 'Chọn mẫu báo cáo để bắt đầu'}
          </p>
        </div>
      </div>

      {!selectedTemplate ? (
        <Card>
          <CardHeader>
            <CardTitle>Chọn mẫu báo cáo</CardTitle>
            <CardDescription>
              Chọn một mẫu phù hợp với loại báo cáo bạn muốn tạo
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TemplateSelector onSelect={handleSelectTemplate} />
          </CardContent>
        </Card>
      ) : (
        <>
          <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
            ← Chọn mẫu khác
          </Button>
          <Card>
            <CardHeader>
              <CardTitle>Thông tin báo cáo</CardTitle>
              <CardDescription>Nhập nội dung báo cáo</CardDescription>
            </CardHeader>
            <CardContent>
              <ReportForm
                defaultValues={defaultValues}
                onSubmit={handleSubmit}
                isLoading={createMutation.isPending}
              />
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
