// src/app/hooks/useBerita.ts

import { useQuery } from '@tanstack/react-query';
import apiClient from '../lib/axios';
import type { Berita, PaginatedResponse } from '@/types';

// === 1. Hook untuk mengambil daftar berita terbaru (misal: untuk halaman utama) ===
export const useBeritaTerbaru = (limit: number = 5) => {
  return useQuery<Berita[], Error>({
    queryKey: ['berita', 'terbaru', limit],
    queryFn: async () => {
      const response = await apiClient.get(`/berita?limit=${limit}&sort=terbaru`);
      return response.data.data; // Asumsi API mengembalikan data dalam properti 'data'
    },
  });
};

// === 2. Hook untuk mengambil daftar berita dengan paginasi (untuk halaman list berita) ===
export const useSemuaBerita = (page: number = 1) => {
    return useQuery<PaginatedResponse<Berita>, Error>({
        queryKey: ['berita', 'semua', page],
        queryFn: async () => {
            const response = await apiClient.get(`/berita?page=${page}`);
            return response.data;
        },
    });
}

// === 3. Hook untuk mengambil satu detail berita berdasarkan ID atau Slug ===
export const useDetailBerita = (idOrSlug: string) => {
  return useQuery<Berita, Error>({
    queryKey: ['berita', idOrSlug],
    queryFn: async () => {
      const response = await apiClient.get(`/berita/${idOrSlug}`);
      return response.data;
    },
    // Opsi 'enabled' ini berguna agar query tidak berjalan jika idOrSlug belum ada
    enabled: !!idOrSlug,
  });
};