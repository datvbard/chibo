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
  dangVienSchema,
  DangVienInput,
  trangThaiLabels,
  gioiTinhLabels,
  TrangThai,
  GioiTinh,
} from '@/lib/validations/dang-vien';

interface MemberFormProps {
  defaultValues?: Partial<DangVienInput>;
  onSubmit: (data: DangVienInput) => void;
  isLoading?: boolean;
}

/**
 * Form for creating/editing party members
 */
export function MemberForm({ defaultValues, onSubmit, isLoading }: MemberFormProps) {
  const form = useForm<DangVienInput>({
    resolver: zodResolver(dangVienSchema),
    defaultValues: {
      hoTen: '',
      ngaySinh: '',
      gioiTinh: 'nam',
      soTheDang: '',
      ngayVaoDang: '',
      ngayChinhThuc: '',
      chucVu: '',
      trinhDoHocVan: '',
      ngheNghiep: '',
      donViCongTac: '',
      diaChi: '',
      soDienThoai: '',
      email: '',
      trangThai: 'dang_sinh_hoat',
      ghiChu: '',
      ...defaultValues,
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Họ tên */}
          <FormField
            control={form.control}
            name="hoTen"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Họ tên *</FormLabel>
                <FormControl>
                  <Input placeholder="Nguyễn Văn A" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Số thẻ đảng */}
          <FormField
            control={form.control}
            name="soTheDang"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Số thẻ đảng *</FormLabel>
                <FormControl>
                  <Input placeholder="123456789" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Ngày sinh */}
          <FormField
            control={form.control}
            name="ngaySinh"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ngày sinh *</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Giới tính */}
          <FormField
            control={form.control}
            name="gioiTinh"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giới tính *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Chọn giới tính" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {(Object.keys(gioiTinhLabels) as GioiTinh[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {gioiTinhLabels[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Ngày vào Đảng */}
          <FormField
            control={form.control}
            name="ngayVaoDang"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ngày vào Đảng *</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Ngày chính thức */}
          <FormField
            control={form.control}
            name="ngayChinhThuc"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ngày chính thức</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Chức vụ */}
          <FormField
            control={form.control}
            name="chucVu"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Chức vụ</FormLabel>
                <FormControl>
                  <Input placeholder="Bí thư, Phó Bí thư..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Trình độ học vấn */}
          <FormField
            control={form.control}
            name="trinhDoHocVan"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Trình độ học vấn</FormLabel>
                <FormControl>
                  <Input placeholder="12/12, Đại học..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Nghề nghiệp */}
          <FormField
            control={form.control}
            name="ngheNghiep"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nghề nghiệp</FormLabel>
                <FormControl>
                  <Input placeholder="Giáo viên, Kỹ sư..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Đơn vị công tác */}
          <FormField
            control={form.control}
            name="donViCongTac"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Đơn vị công tác</FormLabel>
                <FormControl>
                  <Input placeholder="Trường THPT..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Địa chỉ */}
          <FormField
            control={form.control}
            name="diaChi"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>Địa chỉ</FormLabel>
                <FormControl>
                  <Input placeholder="Số nhà, đường, phường/xã..." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Số điện thoại */}
          <FormField
            control={form.control}
            name="soDienThoai"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Số điện thoại</FormLabel>
                <FormControl>
                  <Input placeholder="0901234567" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="example@email.com" {...field} />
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
                      <SelectValue placeholder="Chọn trạng thái" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {(Object.keys(trangThaiLabels) as TrangThai[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {trangThaiLabels[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Ghi chú */}
        <FormField
          control={form.control}
          name="ghiChu"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ghi chú</FormLabel>
              <FormControl>
                <Textarea placeholder="Ghi chú thêm..." {...field} />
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
