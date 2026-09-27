using System;
using System.Collections.Generic;

namespace ProjectManagement.Domain.Entities
{
    public class Project : BaseEntity
    {
        public string Name { get; set; } = string.Empty;
        public string? Description { get; set; }
        public ProjectStatus Status { get; set; } = ProjectStatus.Active;
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public string? ProjectKey { get; set; }

        // Foreign keys
        public Guid OwnerId { get; set; }

        // Navigation properties
        public virtual User Owner { get; set; } = null!;
        public virtual ICollection<ProjectTask> Tasks { get; set; } = new List<ProjectTask>();
        public virtual ICollection<User> TeamMembers { get; set; } = new List<User>();
    }

    public enum ProjectStatus
    {
        Active = 0,
        OnHold = 1,
        Completed = 2,
        Archived = 3
    }
}