import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UploadForm } from '@/components/tai-lieu/upload-form';

/**
 * Document upload page
 */
export default function UploadPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/tai-lieu">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Upload tài liệu</h1>
          <p className="text-muted-foreground">Thêm tài liệu mới vào hệ thống</p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Thông tin tài liệu</CardTitle>
          <CardDescription>
            Hỗ trợ PDF, Word, JPG, PNG với kích thước tối đa 10MB
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UploadForm />
        </CardContent>
      </Card>
    </div>
  );
}
