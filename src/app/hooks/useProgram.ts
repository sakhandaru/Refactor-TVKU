// src/app/hooks/useProgram.ts

import { useQuery } from '@tanstack/react-query';
import apiClient from '../lib/axios';
import type { Program } from '@/types';

// Hook untuk mengambil semua data program
export const useSemuaProgram = () => {
  return useQuery<Program[], Error>({
    queryKey: ['program', 'semua'],
    queryFn: async () => {
      const response = await apiClient.get('/program');
      return response.data.data;
    },
  });
};