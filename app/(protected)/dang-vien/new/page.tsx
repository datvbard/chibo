'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MemberForm } from '@/components/dang-vien/member-form';
import { useCreateDangVien } from '@/hooks/use-dang-vien';
import { DangVienInput } from '@/lib/validations/dang-vien';
import { toast } from 'sonner';

/**
 * Create new party member page
 */
export default function NewMemberPage() {
  const router = useRouter();
  const createMutation = useCreateDangVien();

  const handleSubmit = async (data: DangVienInput) => {
    try {
      await createMutation.mutateAsync(data);
      toast.success('Đã thêm đảng viên mới');
      router.push('/dang-vien');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Không thể thêm đảng viên');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dang-vien">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Thêm đảng viên</h1>
          <p className="text-muted-foreground">Nhập thông tin đảng viên mới</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin đảng viên</CardTitle>
          <CardDescription>Các trường có dấu * là bắt buộc</CardDescription>
        </CardHeader>
        <CardContent>
          <MemberForm onSubmit={handleSubmit} isLoading={createMutation.isPending} />
        </CardContent>
      </Card>
    </div>
  );
}
