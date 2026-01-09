'use client';

import { use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { DeleteMemberDialog } from '@/components/dang-vien/delete-member-dialog';
import { useDangVien, useDeleteDangVien } from '@/hooks/use-dang-vien';
import { trangThaiLabels, gioiTinhLabels } from '@/lib/validations/dang-vien';
import { toast } from 'sonner';
import { useState } from 'react';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * Party member detail page
 */
export default function MemberDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: member, isLoading } = useDangVien(id);
  const deleteMutation = useDeleteDangVien();
  const [showDelete, setShowDelete] = useState(false);

  const handleDelete = async () => {
    try {
      await deleteMutation.mutateAsync(id);
      toast.success('Đã xóa đảng viên');
      router.push('/dang-vien');
    } catch {
      toast.error('Không thể xóa đảng viên');
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-muted-foreground">Đang tải...</p>
      </div>
    );
  }

  if (!member) {
    return (
      <div className="flex h-64 flex-col items-center justify-center gap-4">
        <p className="text-muted-foreground">Không tìm thấy đảng viên</p>
        <Button asChild>
          <Link href="/dang-vien">Quay lại danh sách</Link>
        </Button>
      </div>
    );
  }

  const formatDate = (date: string | null) => {
    if (!date) return '-';
    return new Date(date).toLocaleDateString('vi-VN');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dang-vien">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{member.hoTen}</h1>
            <p className="text-muted-foreground">Số thẻ đảng: {member.soTheDang}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href={`/dang-vien/${id}/edit`}>
              <Pencil className="mr-2 h-4 w-4" />
              Chỉnh sửa
            </Link>
          </Button>
          <Button variant="destructive" onClick={() => setShowDelete(true)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Xóa
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Thông tin cá nhân */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thông tin cá nhân</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow label="Họ tên" value={member.hoTen} />
            <InfoRow label="Ngày sinh" value={formatDate(member.ngaySinh)} />
            <InfoRow label="Giới tính" value={gioiTinhLabels[member.gioiTinh as keyof typeof gioiTinhLabels]} />
            <InfoRow label="Địa chỉ" value={member.diaChi || '-'} />
            <InfoRow label="Số điện thoại" value={member.soDienThoai || '-'} />
            <InfoRow label="Email" value={member.email || '-'} />
          </CardContent>
        </Card>

        {/* Thông tin Đảng */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Thông tin Đảng</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow label="Số thẻ đảng" value={member.soTheDang || '-'} />
            <InfoRow label="Ngày vào Đảng" value={formatDate(member.ngayVaoDang)} />
            <InfoRow label="Ngày chính thức" value={formatDate(member.ngayChinhThuc)} />
            <InfoRow label="Chức vụ" value={member.chucVu || '-'} />
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Trạng thái</span>
              <Badge variant={member.trangThai === 'dang_sinh_hoat' ? 'default' : 'secondary'}>
                {trangThaiLabels[member.trangThai as keyof typeof trangThaiLabels]}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Thông tin nghề nghiệp */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Nghề nghiệp</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <InfoRow label="Trình độ học vấn" value={member.trinhDoHocVan || '-'} />
            <InfoRow label="Nghề nghiệp" value={member.ngheNghiep || '-'} />
            <InfoRow label="Đơn vị công tác" value={member.donViCongTac || '-'} />
          </CardContent>
        </Card>

        {/* Ghi chú */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Ghi chú</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">{member.ghiChu || 'Không có ghi chú'}</p>
          </CardContent>
        </Card>
      </div>

      <DeleteMemberDialog
        open={showDelete}
        onOpenChange={setShowDelete}
        onConfirm={handleDelete}
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}
