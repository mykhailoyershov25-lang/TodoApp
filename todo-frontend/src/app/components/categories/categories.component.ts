import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category, CreateCategoryDto } from '../../models/category.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit {
  categories: Category[] = [];
  showForm = false;
  loading = false;
  editingCategory: Category | null = null;
  categoryForm: CreateCategoryDto = { name: '', color: '#3B82F6' };

  constructor(
    private categoryService: CategoryService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories()
      .subscribe(cats => {
        this.categories = cats;
        this.cdr.detectChanges();
      });
  }

  openCreateForm(): void {
    this.editingCategory = null;
    this.categoryForm = { name: '', color: '#3B82F6' };
    this.showForm = true;
  }

  openEditForm(cat: Category): void {
    this.editingCategory = cat;
    this.categoryForm = { name: cat.name, color: cat.color };
    this.showForm = true;
  }

  saveCategory(): void {
    if (this.loading) return;
    this.loading = true;
    this.showForm = false; // закриваємо одразу!

    if (this.editingCategory) {
      this.categoryService.updateCategory(this.editingCategory.id, this.categoryForm)
        .subscribe(() => {
          this.loading = false;
          this.loadCategories();
        });
    } else {
      this.categoryService.createCategory(this.categoryForm)
        .subscribe(() => {
          this.loading = false;
          this.loadCategories();
        });
    }
  }

  deleteCategory(id: number): void {
    if (confirm('Видалити категорію?')) {
      this.categoryService.deleteCategory(id).subscribe(() => this.loadCategories());
    }
  }
}