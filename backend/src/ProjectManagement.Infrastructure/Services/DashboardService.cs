using Microsoft.EntityFrameworkCore;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Application.Interfaces;
using ProjectManagement.Domain.Entities;
using ProjectManagement.Infrastructure.Data;

namespace ProjectManagement.Infrastructure.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly ApplicationDbContext _context;

        public DashboardService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardStatsDto> GetDashboardStatsAsync(Guid userId, bool isAdmin)
        {
            // Base queries - filter by user if not admin
            var projectsQuery = _context.Projects.Where(p => !p.IsDeleted);
            var tasksQuery = _context.ProjectTasks.Where(t => !t.IsDeleted);

            if (!isAdmin)
            {
                projectsQuery = projectsQuery.Where(p =>
                    p.OwnerId == userId || p.TeamMembers.Any(tm => tm.Id == userId));

                // Tasks in projects the user has access to
                var accessibleProjectIds = await projectsQuery.Select(p => p.Id).ToListAsync();
                tasksQuery = tasksQuery.Where(t => accessibleProjectIds.Contains(t.ProjectId));
            }

            // Get counts
            var totalProjects = await projectsQuery.CountAsync();
            var activeProjects = await projectsQuery.CountAsync(p => p.Status == ProjectStatus.Active);
            var completedProjects = await projectsQuery.CountAsync(p => p.Status == ProjectStatus.Completed);

            var totalTasks = await tasksQuery.CountAsync();
            var todoTasks = await tasksQuery.CountAsync(t => t.Status == ProjectTaskStatus.Todo);
            var inProgressTasks = await tasksQuery.CountAsync(t => t.Status == ProjectTaskStatus.InProgress);
            var reviewTasks = await tasksQuery.CountAsync(t => t.Status == ProjectTaskStatus.Review);
            var doneTasks = await tasksQuery.CountAsync(t => t.Status == ProjectTaskStatus.Done);

            // Overdue = due date passed AND not done
            var now = DateTime.UtcNow;
            var overdueTasks = await tasksQuery.CountAsync(t =>
                t.DueDate.HasValue && t.DueDate < now && t.Status != ProjectTaskStatus.Done);

            // My assigned tasks (not done)
            var myAssignedTasks = await tasksQuery.CountAsync(t =>
                t.AssigneeId == userId && t.Status != ProjectTaskStatus.Done);

            // Tasks by priority
            var tasksByPriority = await tasksQuery
                .GroupBy(t => t.Priority)
                .Select(g => new TaskByPriorityDto
                {
                    Priority = g.Key.ToString(),
                    Count = g.Count()
                })
                .ToListAsync();

            // Recent activity - last 10 tasks created/updated
            var recentTasks = await tasksQuery
                .Include(t => t.Project)
                .Include(t => t.CreatedBy)
                .OrderByDescending(t => t.CreatedAt)
                .Take(5)
                .ToListAsync();

            var recentProjects = await projectsQuery
                .Include(p => p.Owner)
                .OrderByDescending(p => p.CreatedAt)
                .Take(5)
                .ToListAsync();

            var recentActivity = new List<RecentActivityDto>();

            recentActivity.AddRange(recentProjects.Select(p => new RecentActivityDto
            {
                Type = "Project",
                Action = "Created",
                Title = p.Name,
                UserName = $"{p.Owner.FirstName} {p.Owner.LastName}",
                Timestamp = p.CreatedAt
            }));

            recentActivity.AddRange(recentTasks.Select(t => new RecentActivityDto
            {
                Type = "Task",
                Action = t.Status == ProjectTaskStatus.Done ? "Completed" : "Created",
                Title = t.Title,
                UserName = $"{t.CreatedBy.FirstName} {t.CreatedBy.LastName}",
                Timestamp = t.CreatedAt
            }));

            // Take only the 10 most recent combined
            recentActivity = recentActivity
                .OrderByDescending(a => a.Timestamp)
                .Take(10)
                .ToList();

            return new DashboardStatsDto
            {
                TotalProjects = totalProjects,
                ActiveProjects = activeProjects,
                CompletedProjects = completedProjects,
                TotalTasks = totalTasks,
                TodoTasks = todoTasks,
                InProgressTasks = inProgressTasks,
                ReviewTasks = reviewTasks,
                DoneTasks = doneTasks,
                OverdueTasks = overdueTasks,
                MyAssignedTasks = myAssignedTasks,
                TasksByPriority = tasksByPriority,
                RecentActivity = recentActivity
            };
        }
    }
}