'use client';

import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, Trash2, FileText, Image, File, Calendar, User, HardDrive } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DeleteFileDialog } from '@/components/tai-lieu/delete-file-dialog';
import { useTaiLieu, useDeleteTaiLieu } from '@/hooks/use-tai-lieu';
import { loaiTaiLieuLabels } from '@/lib/validations/tai-lieu';
import { formatFileSize, getFileCategory } from '@/lib/blob';
import { toast } from 'sonner';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * Document detail page with preview
 */
export default function DocumentDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: document, isLoading } = useTaiLieu(id);
  const deleteMutation = useDeleteTaiLieu();
  const [showDelete, setShowDelete] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Đã xóa tài liệu');
      router.push('/tai-lieu');
    } catch {
      toast.error('Không thể xóa tài liệu');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Đang tải...</p>
      </div>
    );
  }

  if (!document) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Không tìm thấy tài liệu</p>
        <Button asChild>
          <Link href="/tai-lieu">Quay lại danh sách</Link>
        </Button>
      </div>
    );
  }

  const fileCategory = getFileCategory(document.mimeType || '');
  const FileIcon = { pdf: FileText, word: FileText, image: Image, other: File }[fileCategory];
  const canPreview = fileCategory === 'pdf' || fileCategory === 'image';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/tai-lieu">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{document.tenTaiLieu}</h1>
            <p className="text-muted-foreground">{document.fileName}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <a href={document.fileUrl || '#'} download target="_blank" rel="noopener">
              <Download className="mr-2 h-4 w-4" />
              Tải xuống
            </a>
          </Button>
          <Button variant="destructive" onClick={() => setShowDelete(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Xóa
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Preview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Xem trước</CardTitle>
          </CardHeader>
          <CardContent>
            {canPreview && document.fileUrl ? (
              fileCategory === 'pdf' ? (
                <embed
                  src={document.fileUrl}
                  type="application/pdf"
                  className="h-[600px] w-full rounded border"
                />
              ) : (
                <img
                  src={document.fileUrl}
                  alt={document.tenTaiLieu}
                  className="max-h-[600px] w-full object-contain rounded border"
                />
              )
            ) : (
              <div className="flex h-64 flex-col items-center justify-center gap-4 rounded border bg-muted">
                <FileIcon className="h-16 w-16 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Không thể xem trước loại file này
                </p>
                <Button asChild>
                  <a href={document.fileUrl || '#'} download target="_blank" rel="noopener">
                    <Download className="mr-2 h-4 w-4" />
                    Tải xuống để xem
                  </a>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thông tin</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <FileIcon className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Loại tài liệu</p>
                <Badge variant="secondary">
                  {loaiTaiLieuLabels[document.loaiTaiLieu as keyof typeof loaiTaiLieuLabels]}
                </Badge>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <HardDrive className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Kích thước</p>
                <p className="text-sm text-muted-foreground">
                  {formatFileSize(document.fileSize || 0)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Ngày upload</p>
                <p className="text-sm text-muted-foreground">
                  {document.createdAt ? new Date(document.createdAt).toLocaleDateString('vi-VN') : '-'}
                </p>
              </div>
            </div>
            {document.moTa && (
              <div>
                <p className="text-sm font-medium">Mô tả</p>
                <p className="text-sm text-muted-foreground">{document.moTa}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <DeleteFileDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
