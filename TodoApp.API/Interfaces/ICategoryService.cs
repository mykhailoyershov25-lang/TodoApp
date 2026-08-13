using TodoApp.API.DTOs;

namespace TodoApp.API.Interfaces;

public interface ICategoryService
{
    Task<List<CategoryDto>> GetCategories(int userId);
    Task<CategoryDto> CreateCategory(int userId, CreateCategoryDto dto);
    Task<CategoryDto?> UpdateCategory(int id, int userId, CreateCategoryDto dto);
    Task<bool> DeleteCategory(int id, int userId);
}