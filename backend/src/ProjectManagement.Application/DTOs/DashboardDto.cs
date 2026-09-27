namespace ProjectManagement.Application.DTOs
{
    public class DashboardStatsDto
    {
        public int TotalProjects { get; set; }
        public int ActiveProjects { get; set; }
        public int CompletedProjects { get; set; }
        public int TotalTasks { get; set; }
        public int TodoTasks { get; set; }
        public int InProgressTasks { get; set; }
        public int ReviewTasks { get; set; }
        public int DoneTasks { get; set; }
        public int OverdueTasks { get; set; }
        public int MyAssignedTasks { get; set; }
        public List<RecentActivityDto> RecentActivity { get; set; } = new();
        public List<TaskByPriorityDto> TasksByPriority { get; set; } = new();
    }

    public class RecentActivityDto
    {
        public string Type { get; set; } = string.Empty; // "Project" or "Task"
        public string Action { get; set; } = string.Empty; // "Created", "Updated", "Completed"
        public string Title { get; set; } = string.Empty;
        public string? UserName { get; set; }
        public DateTime Timestamp { get; set; }
    }

    public class TaskByPriorityDto
    {
        public string Priority { get; set; } = string.Empty;
        public int Count { get; set; }
    }
}