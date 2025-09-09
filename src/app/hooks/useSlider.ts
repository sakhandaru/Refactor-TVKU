// src/app/hooks/useSlider.ts

import { useQuery } from '@tanstack/react-query';
import apiClient from '../lib/axios';
import type { Slide } from '@/types';

export const useSlider = () => {
  return useQuery<Slide[], Error>({
    queryKey: ['slider'],
    queryFn: async () => {
      // Ganti '/slider' dengan endpoint API Anda yang sebenarnya untuk data slider
      const response = await apiClient.get('/slider');
      return response.data.data;
    },
  });
};