'use client';

import Link from 'next/link';
import { FileText, MoreHorizontal, Download, Eye, Pencil, Trash2 } from 'lucide-react';
import { BaoCao } from '@/db/schema';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { loaiBaoCaoLabels, trangThaiBaoCaoLabels } from '@/lib/validations/bao-cao';

interface ReportCardProps {
  report: BaoCao;
  onDelete: (id: string) => void;
}

/**
 * Report card for displaying in list/grid
 */
export function ReportCard({ report, onDelete }: ReportCardProps) {
  const statusVariant = {
    nhap: 'secondary',
    hoan_thanh: 'default',
    da_luu_tru: 'outline',
  }[report.trangThai ?? 'nhap'] as 'secondary' | 'default' | 'outline';

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">
            <FileText className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <Link
              href={`/bao-cao/${report.id}`}
              className="font-medium hover:underline line-clamp-1"
            >
              {report.tieuDe}
            </Link>
            <p className="text-xs text-muted-foreground">
              {loaiBaoCaoLabels[report.loaiBaoCao as keyof typeof loaiBaoCaoLabels]} • {report.nam}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Badge variant={statusVariant}>
                {trangThaiBaoCaoLabels[report.trangThai as keyof typeof trangThaiBaoCaoLabels]}
              </Badge>
              {report.kyBaoCao && (
                <span className="text-xs text-muted-foreground">{report.kyBaoCao}</span>
              )}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <Link href={`/bao-cao/${report.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  Xem chi tiết
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/bao-cao/${report.id}/edit`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Chỉnh sửa
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={`/api/bao-cao/${report.id}/export/word`} download>
                  <Download className="mr-2 h-4 w-4" />
                  Tải Word
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(report.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardContent>
    </Card>
  );
}
