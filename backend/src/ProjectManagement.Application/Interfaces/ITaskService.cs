using ProjectManagement.Application.DTOs;

namespace ProjectManagement.Application.Interfaces
{
    public interface ITaskService
    {
        Task<IEnumerable<TaskDto>> GetTasksByProjectAsync(Guid projectId);
        Task<TaskDto?> GetTaskByIdAsync(Guid id);
        Task<IEnumerable<TaskDto>> GetMyTasksAsync(Guid userId);
        Task<TaskDto> CreateTaskAsync(CreateTaskDto request, Guid createdById);
        Task<TaskDto> UpdateTaskAsync(Guid id, UpdateTaskDto request);
        Task<TaskDto> UpdateTaskStatusAsync(Guid id, string status);
        Task<bool> DeleteTaskAsync(Guid id);
    }
}