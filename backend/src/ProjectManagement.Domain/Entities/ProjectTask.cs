using System;

namespace ProjectManagement.Domain.Entities
{
    public class ProjectTask : BaseEntity
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public ProjectTaskStatus Status { get; set; } = ProjectTaskStatus.Todo;
        public TaskPriority Priority { get; set; } = TaskPriority.Medium;
        public DateTime? DueDate { get; set; }
        public int? StoryPoints { get; set; }

        // Foreign keys
        public Guid ProjectId { get; set; }
        public Guid? AssigneeId { get; set; }
        public Guid CreatedById { get; set; }

        // Navigation properties
        public virtual Project Project { get; set; } = null!;
        public virtual User? Assignee { get; set; }
        public virtual User CreatedBy { get; set; } = null!;
    }

    public enum ProjectTaskStatus
    {
        Todo = 0,
        InProgress = 1,
        Review = 2,
        Done = 3
    }

    public enum TaskPriority
    {
        Low = 0,
        Medium = 1,
        High = 2,
        Critical = 3
    }
}