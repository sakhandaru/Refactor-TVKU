// src/app/lib/QueryProvider.tsx

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { useState } from 'react';

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  // Buat instance client-nya. 
  // useState digunakan untuk memastikan client hanya dibuat sekali per lifecycle komponen.
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* React Query Devtools akan muncul di pojok layar saat development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}