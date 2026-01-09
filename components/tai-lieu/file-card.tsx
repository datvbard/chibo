'use client';

import Link from 'next/link';
import { FileText, Image, File, MoreHorizontal, Download, Eye, Trash2 } from 'lucide-react';
import { TaiLieu } from '@/db/schema';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { loaiTaiLieuLabels } from '@/lib/validations/tai-lieu';
import { formatFileSize, getFileCategory } from '@/lib/blob';

interface FileCardProps {
  document: TaiLieu;
  onDelete: (id: string) => void;
}

/**
 * File card for displaying document in grid/list view
 */
export function FileCard({ document, onDelete }: FileCardProps) {
  const fileCategory = getFileCategory(document.mimeType || '');

  const FileIcon = {
    pdf: FileText,
    word: FileText,
    image: Image,
    other: File,
  }[fileCategory];

  const iconColor = {
    pdf: 'text-red-500',
    word: 'text-blue-500',
    image: 'text-green-500',
    other: 'text-gray-500',
  }[fileCategory];

  return (
    <Card className="group transition-shadow hover:shadow-md">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`rounded-lg bg-muted p-2 ${iconColor}`}>
            <FileIcon className="h-6 w-6" />
          </div>
          <div className="min-w-0 flex-1">
            <Link
              href={`/tai-lieu/${document.id}`}
              className="font-medium hover:underline line-clamp-1"
            >
              {document.tenTaiLieu}
            </Link>
            <p className="text-xs text-muted-foreground line-clamp-1">{document.fileName}</p>
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {loaiTaiLieuLabels[document.loaiTaiLieu as keyof typeof loaiTaiLieuLabels]}
              </Badge>
              <span className="text-xs text-muted-foreground">
                {formatFileSize(document.fileSize || 0)}
              </span>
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
                <Link href={`/tai-lieu/${document.id}`}>
                  <Eye className="mr-2 h-4 w-4" />
                  Xem chi tiết
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a href={document.fileUrl || '#'} download target="_blank" rel="noopener">
                  <Download className="mr-2 h-4 w-4" />
                  Tải xuống
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(document.id)} className="text-destructive">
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
