'use client';

import { Button } from '@/components/ui/button';
import { loaiTaiLieuLabels, LoaiTaiLieu } from '@/lib/validations/tai-lieu';
import { cn } from '@/lib/utils';

interface CategoryFilterProps {
  selected: string | undefined;
  onChange: (category: string | undefined) => void;
}

/**
 * Category filter buttons for documents
 */
export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const categories = Object.keys(loaiTaiLieuLabels) as LoaiTaiLieu[];

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selected === undefined ? 'default' : 'outline'}
        size="sm"
        onClick={() => onChange(undefined)}
      >
        Tất cả
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? 'default' : 'outline'}
          size="sm"
          onClick={() => onChange(category)}
        >
          {loaiTaiLieuLabels[category]}
        </Button>
      ))}
    </div>
  );
}
