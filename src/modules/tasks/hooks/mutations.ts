import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createTask, updateTask, deleteTask } from '../services';
import type { CreateTaskArgs, UpdateTaskArgs } from '../services/types';

// Hook para criar task
export const useCreateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['tasks', 'create'],
    mutationFn: (data: CreateTaskArgs) => createTask(data),
    onSuccess: () => {
      // Invalidate and refetch tasks queries
      queryClient.invalidateQueries({ 
        predicate: (query) => query.queryKey.includes('tasks') 
      });
    },
  });
};

// Hook para atualizar task
export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['tasks', 'update'],
    mutationFn: ({ id, data }: { id: string; data: UpdateTaskArgs }) => 
      updateTask(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        predicate: (query) => query.queryKey.includes('tasks') 
      });
    },
  });
};

// Hook para deletar task
export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationKey: ['tasks', 'delete'],
    mutationFn: (id: string) => deleteTask(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ 
        predicate: (query) => query.queryKey.includes('tasks') 
      });
    },
  });
};
