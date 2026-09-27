using System;
using System.Collections.Generic;

namespace ProjectManagement.Application.DTOs
{
    public class ProjectDto : BaseDto
    {
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string ProjectKey { get; set; } = string.Empty;
        public UserDto Owner { get; set; } = new();
        public int TaskCount { get; set; }
        public int CompletedTaskCount { get; set; }
    }

    // DTO for creating a project
    public class CreateProjectDto
    {
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public Guid OwnerId { get; set; }
        public List<Guid> TeamMemberIds { get; set; } = new();
    }

    // DTO for updating a project
    public class UpdateProjectDto
    {
        public string? Name { get; set; }
        public string? Description { get; set; }
        public string? Status { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public List<Guid> TeamMemberIds { get; set; } = new();
    }
}