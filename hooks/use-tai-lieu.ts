'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { TaiLieu } from '@/db/schema';

interface PaginatedResponse {
  data: TaiLieu[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

interface SearchParams {
  page?: number;
  limit?: number;
  search?: string;
  loaiTaiLieu?: string;
}

interface UploadInput {
  file: File;
  tenTaiLieu: string;
  loaiTaiLieu: string;
  moTa?: string;
}

/**
 * Fetch documents with pagination
 */
async function fetchTaiLieu(params: SearchParams): Promise<PaginatedResponse> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', String(params.page));
  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.search) searchParams.set('search', params.search);
  if (params.loaiTaiLieu) searchParams.set('loaiTaiLieu', params.loaiTaiLieu);

  const res = await fetch(`/api/tai-lieu?${searchParams}`);
  if (!res.ok) throw new Error('Failed to fetch documents');
  return res.json();
}

/**
 * Fetch single document
 */
async function fetchTaiLieuById(id: string): Promise<TaiLieu> {
  const res = await fetch(`/api/tai-lieu/${id}`);
  if (!res.ok) throw new Error('Failed to fetch document');
  return res.json();
}

/**
 * Upload document
 */
async function uploadTaiLieu(data: UploadInput): Promise<TaiLieu> {
  const formData = new FormData();
  formData.append('file', data.file);
  formData.append('tenTaiLieu', data.tenTaiLieu);
  formData.append('loaiTaiLieu', data.loaiTaiLieu);
  if (data.moTa) formData.append('moTa', data.moTa);

  const res = await fetch('/api/tai-lieu/upload', {
    method: 'POST',
    body: formData,
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to upload document');
  }
  return res.json();
}

/**
 * Delete document
 */
async function deleteTaiLieu(id: string): Promise<void> {
  const res = await fetch(`/api/tai-lieu/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete document');
}

/**
 * Hook to fetch documents list
 */
export function useTaiLieuList(params: SearchParams = {}) {
  return useQuery({
    queryKey: ['tai-lieu', params],
    queryFn: () => fetchTaiLieu(params),
  });
}

/**
 * Hook to fetch single document
 */
export function useTaiLieu(id: string) {
  return useQuery({
    queryKey: ['tai-lieu', id],
    queryFn: () => fetchTaiLieuById(id),
    enabled: !!id,
  });
}

/**
 * Hook to upload document
 */
export function useUploadTaiLieu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: uploadTaiLieu,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tai-lieu'] });
    },
  });
}

/**
 * Hook to delete document
 */
export function useDeleteTaiLieu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTaiLieu,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tai-lieu'] });
    },
  });
}
