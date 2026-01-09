'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { DangVienInput } from '@/lib/validations/dang-vien';
import { DangVien } from '@/db/schema';

interface PaginatedResponse {
  data: DangVien[];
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
  trangThai?: string;
}

/**
 * Fetch members with pagination
 */
async function fetchDangVien(params: SearchParams): Promise<PaginatedResponse> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', String(params.page));
  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.search) searchParams.set('search', params.search);
  if (params.trangThai) searchParams.set('trangThai', params.trangThai);

  const res = await fetch(`/api/dang-vien?${searchParams}`);
  if (!res.ok) throw new Error('Failed to fetch members');
  return res.json();
}

/**
 * Fetch single member
 */
async function fetchDangVienById(id: string): Promise<DangVien> {
  const res = await fetch(`/api/dang-vien/${id}`);
  if (!res.ok) throw new Error('Failed to fetch member');
  return res.json();
}

/**
 * Create member
 */
async function createDangVien(data: DangVienInput): Promise<DangVien> {
  const res = await fetch('/api/dang-vien', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to create member');
  }
  return res.json();
}

/**
 * Update member
 */
async function updateDangVien({ id, data }: { id: string; data: DangVienInput }): Promise<DangVien> {
  const res = await fetch(`/api/dang-vien/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to update member');
  }
  return res.json();
}

/**
 * Delete member
 */
async function deleteDangVien(id: string): Promise<void> {
  const res = await fetch(`/api/dang-vien/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete member');
}

/**
 * Hook to fetch members list
 */
export function useDangVienList(params: SearchParams = {}) {
  return useQuery({
    queryKey: ['dang-vien', params],
    queryFn: () => fetchDangVien(params),
  });
}

/**
 * Hook to fetch single member
 */
export function useDangVien(id: string) {
  return useQuery({
    queryKey: ['dang-vien', id],
    queryFn: () => fetchDangVienById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create member
 */
export function useCreateDangVien() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDangVien,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dang-vien'] });
    },
  });
}

/**
 * Hook to update member
 */
export function useUpdateDangVien() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateDangVien,
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['dang-vien'] });
      queryClient.invalidateQueries({ queryKey: ['dang-vien', id] });
    },
  });
}

/**
 * Hook to delete member
 */
export function useDeleteDangVien() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDangVien,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['dang-vien'] });
    },
  });
}
