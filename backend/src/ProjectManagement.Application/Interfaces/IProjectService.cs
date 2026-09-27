using ProjectManagement.Application.DTOs;

namespace ProjectManagement.Application.Interfaces
{
    public interface IProjectService
    {
        Task<IEnumerable<ProjectDto>> GetAllProjectsAsync(Guid userId, bool isAdmin);
        Task<ProjectDto?> GetProjectByIdAsync(Guid id);
        Task<ProjectDto> CreateProjectAsync(CreateProjectDto request, Guid ownerId);
        Task<ProjectDto> UpdateProjectAsync(Guid id, UpdateProjectDto request);
        Task<bool> DeleteProjectAsync(Guid id);
        Task<IEnumerable<ProjectDto>> GetProjectsByUserAsync(Guid userId);
    }
}