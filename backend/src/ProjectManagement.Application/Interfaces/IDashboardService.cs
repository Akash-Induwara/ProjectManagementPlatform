using ProjectManagement.Application.DTOs;

namespace ProjectManagement.Application.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardStatsDto> GetDashboardStatsAsync(Guid userId, bool isAdmin);
    }
}