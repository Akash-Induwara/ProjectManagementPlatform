using System;

namespace ProjectManagement.Domain.Entities
{
    public class Comment : BaseEntity
    {
        public string Content { get; set; } = string.Empty;

        // Foreign keys
        public Guid TaskId { get; set; }
        public Guid AuthorId { get; set; }

        // Navigation properties
        public virtual ProjectTask Task { get; set; } = null!;
        public virtual User Author { get; set; } = null!;
    }
}