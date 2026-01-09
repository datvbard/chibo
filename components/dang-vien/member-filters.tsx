'use client';

import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { trangThaiLabels, TrangThai } from '@/lib/validations/dang-vien';

interface MemberFiltersProps {
  onSearchChange: (value: string) => void;
  onStatusChange: (value: string | undefined) => void;
  search: string;
  status: string | undefined;
}

/**
 * Search and filter controls for member list
 */
export function MemberFilters({ onSearchChange, onStatusChange, search, status }: MemberFiltersProps) {
  const [searchInput, setSearchInput] = useState(search);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(searchInput);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput, onSearchChange]);

  const clearFilters = () => {
    setSearchInput('');
    onSearchChange('');
    onStatusChange(undefined);
  };

  const hasFilters = search || status;

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Tìm theo họ tên, số thẻ đảng..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="pl-9"
        />
      </div>
      <Select value={status || ''} onValueChange={(v) => onStatusChange(v || undefined)}>
        <SelectTrigger className="w-full sm:w-[180px]">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="">Tất cả</SelectItem>
          {(Object.keys(trangThaiLabels) as TrangThai[]).map((key) => (
            <SelectItem key={key} value={key}>
              {trangThaiLabels[key]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters}>
          <X className="mr-2 h-4 w-4" />
          Xóa bộ lọc
        </Button>
      )}
    </div>
  );
}
