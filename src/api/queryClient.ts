import { QueryClient } from '@tanstack/react-query';

// Create QueryClient with optimized configuration for React Query v5
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Default cache time: 5 minutes
      staleTime: 1000 * 60 * 5,
      // Time to keep data in cache: 10 minutes
      gcTime: 1000 * 60 * 10, // Previously cacheTime in v4
      // Automatically refetch when window is focused
      refetchOnWindowFocus: false,
      // Retry when request fails
      retry: 1,
      // Retry delay
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
    },
    mutations: {
      // Retry for mutations
      retry: 0,
    },
  },
});
