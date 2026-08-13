import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { Task, CreateTaskDto, UpdateTaskDto, PagedResult } from '../../models/task.model';
import { Category } from '../../models/category.model';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss'
})
export class TasksComponent implements OnInit {
  pagedResult: PagedResult<Task> | null = null;
  categories: Category[] = [];
  username = '';
  loading = false;

  // Фільтри
  search = '';
  selectedCategoryId: number | undefined = undefined;
  currentPage = 1;
  pageSize = 10;

  // Форма створення/редагування
  showForm = false;
  editingTask: Task | null = null;
  taskForm: CreateTaskDto = { title: '', description: '', categoryId: undefined };

  constructor(
    private taskService: TaskService,
    private categoryService: CategoryService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername() || '';
    this.loadCategories();
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.taskService.getTasks(this.currentPage, this.pageSize, this.search, this.selectedCategoryId)
      .subscribe(result => {
        this.pagedResult = result;
        this.loading = false;
        this.cdr.detectChanges();
      });
  }

  loadCategories(): void {
    this.categoryService.getCategories()
      .subscribe(cats => {
        this.categories = cats;
        this.cdr.detectChanges();
      });
  }

  onSearch(): void {
    this.currentPage = 1;
    this.loadTasks();
  }

  onCategoryFilter(categoryId: string): void {
    this.selectedCategoryId = categoryId ? Number(categoryId) : undefined;
    this.currentPage = 1;
    this.loadTasks();
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.loadTasks();
  }

  openCreateForm(): void {
    this.editingTask = null;
    this.taskForm = { title: '', description: '', categoryId: undefined };
    this.showForm = true;
  }

  openEditForm(task: Task): void {
    this.editingTask = task;
    this.taskForm = {
      title: task.title,
      description: task.description,
      categoryId: task.categoryId
    };
    this.showForm = true;
  }

  saveTask(): void {
    if (this.loading) return;
    this.loading = true;
    this.showForm = false; // закриваємо одразу!

    if (this.editingTask) {
      const dto: UpdateTaskDto = {
        title: this.taskForm.title,
        description: this.taskForm.description,
        isCompleted: this.editingTask.isCompleted,
        categoryId: this.taskForm.categoryId
      };
      this.taskService.updateTask(this.editingTask.id, dto).subscribe(() => {
        this.loading = false;
        this.loadTasks();
      });
    } else {
      this.taskService.createTask(this.taskForm).subscribe(() => {
        this.loading = false;
        this.loadTasks();
      });
    }
  }

  toggleComplete(task: Task): void {
    const dto: UpdateTaskDto = {
      title: task.title,
      description: task.description,
      isCompleted: !task.isCompleted,
      categoryId: task.categoryId
    };
    this.taskService.updateTask(task.id, dto).subscribe(() => this.loadTasks());
  }

  deleteTask(id: number): void {
    if (confirm('Видалити завдання?')) {
      this.taskService.deleteTask(id).subscribe(() => this.loadTasks());
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  getPages(): number[] {
    if (!this.pagedResult) return [];
    return Array.from({ length: this.pagedResult.totalPages }, (_, i) => i + 1);
  }
}