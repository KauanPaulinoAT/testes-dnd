import { api } from "../../../data/source/api";
import type { 
  GetTasksResult, 
  CreateTaskArgs, 
  CreateTaskResult,
  UpdateTaskArgs, 
  UpdateTaskResult,
  DeleteTaskArgs, 
  DeleteTaskResult 
} from "./types";

// GET - Fetch all tasks
export const getTasks = async (): Promise<GetTasksResult> => {
    const result = await api.get('/tasks');
    return result.data.data || result.data;
};

// POST - Create new task
export const createTask = async (data: CreateTaskArgs): Promise<CreateTaskResult> => {
  const result = await api.post('/tasks', data);
  return result.data.data || result.data;
};

// PUT - Update existing task
export const updateTask = async (id: string, data: UpdateTaskArgs): Promise<UpdateTaskResult> => {
  const result = await api.put(`/tasks/${id}`, data);
  return result.data.data || result.data;
};

// DELETE - Remove task
export const deleteTask = async (id: DeleteTaskArgs): Promise<DeleteTaskResult> => {
  await api.delete(`/tasks/${id}`);
};
