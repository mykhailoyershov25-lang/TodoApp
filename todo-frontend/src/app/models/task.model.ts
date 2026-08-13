export interface Task {
  id: number;
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: string;
  createdAt: string;
  categoryId?: number;
  categoryName?: string;
  categoryColor?: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  dueDate?: string;
  categoryId?: number;
}

export interface UpdateTaskDto {
  title: string;
  description?: string;
  isCompleted: boolean;
  dueDate?: string;
  categoryId?: number;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  totalPages: number;
}