'use client';

import { TaiLieu } from '@/db/schema';
import { FileCard } from './file-card';

interface FileGridProps {
  documents: TaiLieu[];
  onDelete: (id: string) => void;
}

/**
 * Grid view for documents
 */
export function FileGrid({ documents, onDelete }: FileGridProps) {
  if (documents.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-muted-foreground">
        Không có tài liệu nào
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {documents.map((doc) => (
        <FileCard key={doc.id} document={doc} onDelete={onDelete} />
      ))}
    </div>
  );
}
