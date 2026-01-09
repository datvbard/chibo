'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MemberForm } from '@/components/dang-vien/member-form';
import { useDangVien, useUpdateDangVien } from '@/hooks/use-dang-vien';
import { DangVienInput } from '@/lib/validations/dang-vien';
import { toast } from 'sonner';

interface PageProps {
  params: Promise<{ id: string }>;
}

/**
 * Edit party member page
 */
export default function EditMemberPage({ params }: PageProps) {
  const { id } = use(params);
  const router = useRouter();
  const { data: member, isLoading } = useDangVien(id);
  const updateMutation = useUpdateDangVien();

  const handleSubmit = async (data: DangVienInput) => {
    try {
      await updateMutation.mutateAsync({ id, data });
      toast.success('Đã cập nhật thông tin đảng viên');
      router.push(`/dang-vien/${id}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Không thể cập nhật thông tin');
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

  // Convert member data to form input format
  const defaultValues: Partial<DangVienInput> = {
    hoTen: member.hoTen,
    ngaySinh: member.ngaySinh || '',
    gioiTinh: member.gioiTinh as 'nam' | 'nu',
    soTheDang: member.soTheDang || '',
    ngayVaoDang: member.ngayVaoDang || '',
    ngayChinhThuc: member.ngayChinhThuc || '',
    chucVu: member.chucVu || '',
    trinhDoHocVan: member.trinhDoHocVan || '',
    ngheNghiep: member.ngheNghiep || '',
    donViCongTac: member.donViCongTac || '',
    diaChi: member.diaChi || '',
    soDienThoai: member.soDienThoai || '',
    email: member.email || '',
    trangThai: member.trangThai as DangVienInput['trangThai'],
    ghiChu: member.ghiChu || '',
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/dang-vien/${id}`}>
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Chỉnh sửa đảng viên</h1>
          <p className="text-muted-foreground">{member.hoTen}</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin đảng viên</CardTitle>
          <CardDescription>Các trường có dấu * là bắt buộc</CardDescription>
        </CardHeader>
        <CardContent>
          <MemberForm
            defaultValues={defaultValues}
            onSubmit={handleSubmit}
            isLoading={updateMutation.isPending}
          />
        </CardContent>
      </Card>
    </div>
  );
}
