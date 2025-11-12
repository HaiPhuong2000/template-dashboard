import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axiosInstance from './axios';
import { Post } from '../types/post';

// Fetch list of posts from JSONPlaceholder
export const usePosts = () => {
  return useQuery({
    queryKey: ['posts'],
    queryFn: async () => {
      // JSONPlaceholder API returns array directly, no wrapper
      const response = await axiosInstance.get<Post[]>(
        'https://jsonplaceholder.typicode.com/posts'
      );
      return response.data;
    },
  });
};

// Fetch a specific post
export const usePost = (id: number) => {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: async () => {
      const response = await axiosInstance.get<Post>(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );
      return response.data;
    },
    enabled: !!id,
  });
};

// Create post mutation
export const useCreatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newPost: Omit<Post, 'id'>) => {
      const response = await axiosInstance.post<Post>(
        'https://jsonplaceholder.typicode.com/posts',
        newPost
      );
      return response.data;
    },
    onSuccess: () => {
      // Invalidate and refetch posts list after successful creation
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

// Update post mutation
export const useUpdatePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<Post> & { id: number }) => {
      const response = await axiosInstance.put<Post>(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        data
      );
      return response.data;
    },
    onSuccess: (data) => {
      // Update cache for specific post
      queryClient.setQueryData(['posts', data.id], data);
      // Invalidate list to refetch
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

// Delete post mutation
export const useDeletePost = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await axiosInstance.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      return id;
    },
    onSuccess: (id) => {
      // Remove post from cache
      queryClient.removeQueries({ queryKey: ['posts', id] });
      // Invalidate list
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};
