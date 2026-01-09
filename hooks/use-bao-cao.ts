'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { BaoCao } from '@/db/schema';
import { BaoCaoInput } from '@/lib/validations/bao-cao';

interface PaginatedResponse {
  data: BaoCao[];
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
  loaiBaoCao?: string;
  nam?: number;
}

/**
 * Fetch reports with pagination
 */
async function fetchBaoCao(params: SearchParams): Promise<PaginatedResponse> {
  const searchParams = new URLSearchParams();
  if (params.page) searchParams.set('page', String(params.page));
  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.search) searchParams.set('search', params.search);
  if (params.loaiBaoCao) searchParams.set('loaiBaoCao', params.loaiBaoCao);
  if (params.nam) searchParams.set('nam', String(params.nam));

  const res = await fetch(`/api/bao-cao?${searchParams}`);
  if (!res.ok) throw new Error('Failed to fetch reports');
  return res.json();
}

/**
 * Fetch single report
 */
async function fetchBaoCaoById(id: string): Promise<BaoCao> {
  const res = await fetch(`/api/bao-cao/${id}`);
  if (!res.ok) throw new Error('Failed to fetch report');
  return res.json();
}

/**
 * Create report
 */
async function createBaoCao(data: BaoCaoInput): Promise<BaoCao> {
  const res = await fetch('/api/bao-cao', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to create report');
  }
  return res.json();
}

/**
 * Update report
 */
async function updateBaoCao({ id, data }: { id: string; data: BaoCaoInput }): Promise<BaoCao> {
  const res = await fetch(`/api/bao-cao/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Failed to update report');
  }
  return res.json();
}

/**
 * Delete report
 */
async function deleteBaoCao(id: string): Promise<void> {
  const res = await fetch(`/api/bao-cao/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete report');
}

/**
 * Hook to fetch reports list
 */
export function useBaoCaoList(params: SearchParams = {}) {
  return useQuery({
    queryKey: ['bao-cao', params],
    queryFn: () => fetchBaoCao(params),
  });
}

/**
 * Hook to fetch single report
 */
export function useBaoCao(id: string) {
  return useQuery({
    queryKey: ['bao-cao', id],
    queryFn: () => fetchBaoCaoById(id),
    enabled: !!id,
  });
}

/**
 * Hook to create report
 */
export function useCreateBaoCao() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBaoCao,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bao-cao'] });
    },
  });
}

/**
 * Hook to update report
 */
export function useUpdateBaoCao() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateBaoCao,
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['bao-cao'] });
      queryClient.invalidateQueries({ queryKey: ['bao-cao', id] });
    },
  });
}

/**
 * Hook to delete report
 */
export function useDeleteBaoCao() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBaoCao,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bao-cao'] });
    },
  });
}
