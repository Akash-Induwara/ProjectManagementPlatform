using System;
using System.Collections.Generic;

namespace ProjectManagement.Domain.Entities
{
    public class User : BaseEntity
    {
        public string Email { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public string? ProfilePictureUrl { get; set; }
        public UserRole Role { get; set; } = UserRole.TeamMember;
        public bool IsActive { get; set; } = true;
        public DateTime? LastLoginAt { get; set; }

        // Navigation properties
        public virtual ICollection<Project> Projects { get; set; } = new List<Project>(); // Owned projects
        public virtual ICollection<Project> MemberProjects { get; set; } = new List<Project>(); // Projects where user is team member
        public virtual ICollection<ProjectTask> AssignedTasks { get; set; } = new List<ProjectTask>();
        public virtual ICollection<ProjectTask> CreatedTasks { get; set; } = new List<ProjectTask>();
    }

    public enum UserRole
    {
        Admin = 0,
        ProjectManager = 1,
        TeamMember = 2
    }
}