// src/types/Task.ts

export interface Task {
  id: string; // Changed from number to string to match the type in useTaskStore.ts
  title: string;
  description?: string; // Updated to make description optional
  completed: boolean;
  dueDate?: Date; // Updated to make dueDate optional
}
