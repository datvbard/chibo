import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-8">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">Hệ thống Quản lý Chi bộ</CardTitle>
          <CardDescription>Party Cell Management System</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-center text-muted-foreground">
            Chào mừng đến với hệ thống quản lý chi bộ Đảng. Vui lòng đăng nhập để tiếp tục.
          </p>
          <Button asChild className="w-full">
            <Link href="/login">Đăng nhập</Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link href="/register">Đăng ký tài khoản</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
