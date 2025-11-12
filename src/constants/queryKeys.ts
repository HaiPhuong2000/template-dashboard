// Query keys for React Query
// Helps manage cache keys consistently

export const queryKeys = {
  // Example for resources
  users: {
    all: ['users'] as const,
    lists: () => [...queryKeys.users.all, 'list'] as const,
    list: (filters: string) => [...queryKeys.users.lists(), { filters }] as const,
    details: () => [...queryKeys.users.all, 'detail'] as const,
    detail: (id: string | number) => [...queryKeys.users.details(), id] as const,
  },
  
  // Add other query keys here
  // posts: {
  //   all: ['posts'] as const,
  //   lists: () => [...queryKeys.posts.all, 'list'] as const,
  //   list: (filters: string) => [...queryKeys.posts.lists(), { filters }] as const,
  //   details: () => [...queryKeys.posts.all, 'detail'] as const,
  //   detail: (id: string | number) => [...queryKeys.posts.details(), id] as const,
  // },
} as const;

