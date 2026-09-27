using System;

namespace ProjectManagement.Application.DTOs
{
    public class TaskDto : BaseDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Status { get; set; } = string.Empty;
        public string Priority { get; set; } = string.Empty;
        public DateTime? DueDate { get; set; }
        public int? StoryPoints { get; set; }
        public Guid ProjectId { get; set; }
        public string ProjectName { get; set; } = string.Empty;
        public UserDto? Assignee { get; set; }
        public UserDto CreatedBy { get; set; } = new();
    }

    // DTO for creating a task
    public class CreateTaskDto
    {
        public string Title { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Priority { get; set; } = "Medium";
        public DateTime? DueDate { get; set; }
        public int? StoryPoints { get; set; }
        public Guid ProjectId { get; set; }
        public Guid? AssigneeId { get; set; }
    }

    // DTO for updating a task
    public class UpdateTaskDto
    {
        public string? Title { get; set; }
        public string? Description { get; set; }
        public string? Status { get; set; }
        public string? Priority { get; set; }
        public DateTime? DueDate { get; set; }
        public int? StoryPoints { get; set; }
        public Guid? AssigneeId { get; set; }
    }

    // DTO for updating task status (common operation)
    public class UpdateTaskStatusDto
    {
        public string Status { get; set; } = string.Empty;
    }
}