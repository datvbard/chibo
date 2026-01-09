'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Upload, X, FileText, Image, File } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { useUploadTaiLieu } from '@/hooks/use-tai-lieu';
import { loaiTaiLieuLabels, LoaiTaiLieu, isValidFileType, isValidFileSize, ALLOWED_EXTENSIONS } from '@/lib/validations/tai-lieu';
import { formatFileSize, getFileCategory } from '@/lib/blob';
import { toast } from 'sonner';

/**
 * Upload form with drag & drop support
 */
export function UploadForm() {
  const router = useRouter();
  const uploadMutation = useUploadTaiLieu();
  const [file, setFile] = useState<File | null>(null);
  const [tenTaiLieu, setTenTaiLieu] = useState('');
  const [loaiTaiLieu, setLoaiTaiLieu] = useState<LoaiTaiLieu>('khac');
  const [moTa, setMoTa] = useState('');
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      validateAndSetFile(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      validateAndSetFile(selectedFile);
    }
  };

  const validateAndSetFile = (selectedFile: File) => {
    if (!isValidFileType(selectedFile)) {
      toast.error(`Loại file không được hỗ trợ. Chỉ chấp nhận: ${ALLOWED_EXTENSIONS.join(', ')}`);
      return;
    }
    if (!isValidFileSize(selectedFile)) {
      toast.error('File quá lớn. Kích thước tối đa là 10MB.');
      return;
    }
    setFile(selectedFile);
    if (!tenTaiLieu) {
      setTenTaiLieu(selectedFile.name.replace(/\.[^/.]+$/, ''));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      toast.error('Vui lòng chọn file để upload');
      return;
    }

    if (!tenTaiLieu.trim()) {
      toast.error('Vui lòng nhập tên tài liệu');
      return;
    }

    try {
      await uploadMutation.mutateAsync({
        file,
        tenTaiLieu: tenTaiLieu.trim(),
        loaiTaiLieu,
        moTa: moTa.trim() || undefined,
      });
      toast.success('Đã upload tài liệu thành công');
      router.push('/tai-lieu');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Upload thất bại');
    }
  };

  const fileCategory = file ? getFileCategory(file.type) : null;
  const FileIcon = fileCategory
    ? { pdf: FileText, word: FileText, image: Image, other: File }[fileCategory]
    : File;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Dropzone */}
      <div
        className={`relative rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
          dragActive ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {file ? (
          <Card>
            <CardContent className="flex items-center gap-4 p-4">
              <FileIcon className="h-10 w-10 text-muted-foreground" />
              <div className="flex-1 text-left">
                <p className="font-medium">{file.name}</p>
                <p className="text-sm text-muted-foreground">{formatFileSize(file.size)}</p>
              </div>
              <Button type="button" variant="ghost" size="icon" onClick={() => setFile(null)}>
                <X className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
            <p className="mt-2 text-sm text-muted-foreground">
              Kéo thả file vào đây hoặc click để chọn
            </p>
            <p className="text-xs text-muted-foreground">
              PDF, Word, JPG, PNG (tối đa 10MB)
            </p>
            <input
              type="file"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
              onChange={handleFileSelect}
              className="absolute inset-0 cursor-pointer opacity-0"
            />
          </>
        )}
      </div>

      {/* Form fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tenTaiLieu">Tên tài liệu *</Label>
          <Input
            id="tenTaiLieu"
            value={tenTaiLieu}
            onChange={(e) => setTenTaiLieu(e.target.value)}
            placeholder="Nhập tên tài liệu"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="loaiTaiLieu">Loại tài liệu *</Label>
          <Select value={loaiTaiLieu} onValueChange={(v) => setLoaiTaiLieu(v as LoaiTaiLieu)}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(loaiTaiLieuLabels) as LoaiTaiLieu[]).map((key) => (
                <SelectItem key={key} value={key}>
                  {loaiTaiLieuLabels[key]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="moTa">Mô tả</Label>
        <Textarea
          id="moTa"
          value={moTa}
          onChange={(e) => setMoTa(e.target.value)}
          placeholder="Mô tả về tài liệu (không bắt buộc)"
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Hủy
        </Button>
        <Button type="submit" disabled={uploadMutation.isPending || !file}>
          {uploadMutation.isPending ? 'Đang upload...' : 'Upload'}
        </Button>
      </div>
    </form>
  );
}
