using TodoApp.API.DTOs;

namespace TodoApp.API.Interfaces;

public interface ITaskService
{
    Task<PagedResult<TaskDto>> GetTasks(int userId, int page, int pageSize, string? search, int? categoryId);
    Task<TaskDto?> GetTaskById(int id, int userId);
    Task<TaskDto> CreateTask(int userId, CreateTaskDto dto);
    Task<TaskDto?> UpdateTask(int id, int userId, UpdateTaskDto dto);
    Task<bool> DeleteTask(int id, int userId);
}