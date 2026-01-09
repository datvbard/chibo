'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  baoCaoSchema,
  BaoCaoInput,
  loaiBaoCaoLabels,
  trangThaiBaoCaoLabels,
  LoaiBaoCao,
  TrangThaiBaoCao,
} from '@/lib/validations/bao-cao';

interface ReportFormProps {
  defaultValues?: Partial<BaoCaoInput>;
  onSubmit: (data: BaoCaoInput) => void;
  isLoading?: boolean;
}

/**
 * Form for creating/editing reports
 */
export function ReportForm({ defaultValues, onSubmit, isLoading }: ReportFormProps) {
  const currentYear = new Date().getFullYear();

  const form = useForm<BaoCaoInput>({
    resolver: zodResolver(baoCaoSchema),
    defaultValues: {
      tieuDe: '',
      loaiBaoCao: 'bao_cao_thang',
      noiDung: '',
      kyBaoCao: '',
      nam: currentYear,
      trangThai: 'nhap',
      ...defaultValues,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Tiêu đề */}
          <FormField
            control={form.control}
            name="tieuDe"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>Tiêu đề *</FormLabel>
                <FormControl>
                  <Input placeholder="Nhập tiêu đề báo cáo" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Loại báo cáo */}
          <FormField
            control={form.control}
            name="loaiBaoCao"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Loại báo cáo *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn loại báo cáo" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {(Object.keys(loaiBaoCaoLabels) as LoaiBaoCao[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {loaiBaoCaoLabels[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Năm */}
          <FormField
            control={form.control}
            name="nam"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Năm *</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={2000}
                    max={2100}
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Kỳ báo cáo */}
          <FormField
            control={form.control}
            name="kyBaoCao"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Kỳ báo cáo</FormLabel>
                <FormControl>
                  <Input placeholder="Tháng 1, Quý 1, v.v." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Trạng thái */}
          <FormField
            control={form.control}
            name="trangThai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Trạng thái</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {(Object.keys(trangThaiBaoCaoLabels) as TrangThaiBaoCao[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {trangThaiBaoCaoLabels[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Nội dung */}
        <FormField
          control={form.control}
          name="noiDung"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nội dung *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Nhập nội dung báo cáo..."
                  className="min-h-[300px] font-mono"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end gap-4">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Đang lưu...' : 'Lưu'}
          </Button>
        </div>
      </form>
    </Form>
  );
}
