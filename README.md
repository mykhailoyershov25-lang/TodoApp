# Todo Application

Веб-застосунок для управління завданнями, розроблений за прикладом Microsoft To-Do.

## Технології

### Backend
- .NET Core 10 — Web API
- Entity Framework Core 10 — ORM (Code First)
- MS SQL Server — база даних
- JWT Bearer — автентифікація
- BCrypt — шифрування паролів
- Swagger — документація API

### Frontend
- Angular 19
- TypeScript
- Bootstrap 5
- RxJS

## Функціональність

- Реєстрація та вхід в систему (JWT автентифікація)
- Вхід через Email або Username
- Створення, перегляд, редагування, видалення завдань
- Категорії для завдань з кольоровим маркуванням
- Пошук завдань в реальному часі
- Фільтрація по категоріях
- Пагінація списку завдань
- Захист роутів через Auth Guard

##  Архітектура Backend

Проєкт використовує 4-рівневу архітектуру:

```
Controllers  →  отримує HTTP запити
Services     →  бізнес логіка
Interfaces   →  контракти для Dependency Injection
Data Access  →  робота з БД через EF Core
```

### Структура проєкту
```
TodoApp.API/
├── Controllers/
│   ├── AuthController.cs
│   ├── TasksController.cs
│   └── CategoriesController.cs
├── Services/
│   ├── AuthService.cs
│   ├── TaskService.cs
│   └── CategoryService.cs
├── Interfaces/
│   ├── IAuthService.cs
│   ├── ITaskService.cs
│   └── ICategoryService.cs
├── Data/
│   └── AppDbContext.cs
├── Models/
│   ├── User.cs
│   ├── TaskItem.cs
│   └── Category.cs
└── DTOs/
    ├── AuthResponseDto.cs
    ├── LoginDto.cs
    ├── RegisterDto.cs
    ├── TaskDto.cs
    ├── CreateTaskDto.cs
    ├── UpdateTaskDto.cs
    ├── CategoryDto.cs
    ├── CreateCategoryDto.cs
    └── PagedResult.cs
```

## 🗄️ База даних

```
Users ──< Categories
Users ──< Tasks
Categories ──< Tasks
```

## 📡 API Endpoints

### Auth
| Метод | URL | Опис |
|-------|-----|------|
| POST | /api/Auth/register | Реєстрація |
| POST | /api/Auth/login | Вхід |

### Tasks
| Метод | URL | Опис |
|-------|-----|------|
| GET | /api/Tasks | Список завдань (пагінація, пошук, фільтр) |
| GET | /api/Tasks/{id} | Отримати завдання |
| POST | /api/Tasks | Створити завдання |
| PUT | /api/Tasks/{id} | Оновити завдання |
| DELETE | /api/Tasks/{id} | Видалити завдання |

### Categories
| Метод | URL | Опис |
|-------|-----|------|
| GET | /api/Categories | Список категорій |
| POST | /api/Categories | Створити категорію |
| PUT | /api/Categories/{id} | Оновити категорію |
| DELETE | /api/Categories/{id} | Видалити категорію |

## Запуск проєкту

### 1. Запуск MS SQL в Docker
```bash
docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=YourPassword123!" \
  -p 1433:1433 --name mssql -d \
  mcr.microsoft.com/mssql/server:2022-latest
```

### 2. Запуск Backend
```bash
cd TodoApp.API
dotnet ef database update
dotnet run
```

API доступне на: `http://localhost:5063`

Swagger UI: `http://localhost:5063/swagger`

### 3. Запуск Frontend
```bash
cd todo-frontend
npm install
ng serve
```

Застосунок доступний на: `http://localhost:4200`
