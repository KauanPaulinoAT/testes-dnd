import type { Task } from "../../../schemas/task.schema";

export type GetTasksResult = { tasks: Task[] } | undefined;

// CREATE operations
export interface CreateTaskArgs {
  name: string;
}

export type CreateTaskResult = Task;

// UPDATE operations
export interface UpdateTaskArgs {
  content?: string;
  completed?: boolean;
}

export type UpdateTaskResult = Task;

// DELETE operations
export type DeleteTaskArgs = string;
export type DeleteTaskResult = void;
