import Link from 'next/link';
import { UserPlus, Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const actions = [
  {
    title: 'Thêm đảng viên',
    href: '/dang-vien/new',
    icon: UserPlus,
  },
  {
    title: 'Upload tài liệu',
    href: '/tai-lieu/upload',
    icon: Upload,
  },
  {
    title: 'Tạo báo cáo',
    href: '/bao-cao/new',
    icon: FileText,
  },
];

/**
 * Quick action buttons for common tasks
 */
export function QuickActions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Thao tác nhanh</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Button key={action.href} variant="outline" asChild>
              <Link href={action.href}>
                <Icon className="mr-2 h-4 w-4" />
                {action.title}
              </Link>
            </Button>
          );
        })}
      </CardContent>
    </Card>
  );
}
