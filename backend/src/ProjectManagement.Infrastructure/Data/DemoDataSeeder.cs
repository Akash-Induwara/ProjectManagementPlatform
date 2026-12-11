using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Application.Interfaces;
using ProjectManagement.Domain.Entities;

namespace ProjectManagement.Infrastructure.Data
{
    /// <summary>
    /// Creates a demo workspace the first time the API starts against an empty
    /// database, so anyone cloning the repository can sign in and look around.
    /// </summary>
    public static class DemoDataSeeder
    {
        public const string DemoEmail = "demo@projecthub.dev";
        public const string DemoPassword = "Demo123!";

        public static async Task SeedAsync(IServiceProvider services)
        {
            using var scope = services.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
            var authService = scope.ServiceProvider.GetRequiredService<IAuthService>();

            await context.Database.MigrateAsync();

            if (await context.Users.AnyAsync(user => user.Email == DemoEmail))
                return;

            await authService.RegisterAsync(new RegisterRequestDto
            {
                Email = DemoEmail,
                FirstName = "Demo",
                LastName = "User",
                Password = DemoPassword,
                Role = "TeamMember"
            });

            await authService.RegisterAsync(new RegisterRequestDto
            {
                Email = "maya@projecthub.dev",
                FirstName = "Maya",
                LastName = "Fernando",
                Password = DemoPassword,
                Role = "ProjectManager"
            });

            await authService.RegisterAsync(new RegisterRequestDto
            {
                Email = "arun@projecthub.dev",
                FirstName = "Arun",
                LastName = "Silva",
                Password = DemoPassword,
                Role = "TeamMember"
            });

            await authService.RegisterAsync(new RegisterRequestDto
            {
                Email = "nethmi@projecthub.dev",
                FirstName = "Nethmi",
                LastName = "Jayasuriya",
                Password = DemoPassword,
                Role = "TeamMember"
            });

            var users = await context.Users
                .Where(user => !user.IsDeleted)
                .ToListAsync();

            var demo = users.First(user => user.Email == DemoEmail);
            var maya = users.First(user => user.Email == "maya@projecthub.dev");
            var arun = users.First(user => user.Email == "arun@projecthub.dev");
            var nethmi = users.First(user => user.Email == "nethmi@projecthub.dev");
            var today = DateTime.UtcNow.Date;

            var website = CreateProject(
                "Website Redesign",
                "Refresh the marketing site with a new design system, faster pages and a clearer pricing story.",
                "WEB-101",
                demo,
                today.AddDays(-24),
                today.AddDays(18),
                demo, maya, arun, nethmi);

            var mobile = CreateProject(
                "Mobile Banking App",
                "Ship the v2 mobile experience: biometric login, instant transfers and spending insights.",
                "MOB-204",
                demo,
                today.AddDays(-10),
                today.AddDays(40),
                demo, maya, arun, nethmi);

            var campaign = CreateProject(
                "Q1 Marketing Campaign",
                "Plan and launch the January campaign across email, social and paid search.",
                "QMA-310",
                maya,
                today.AddDays(-5),
                today.AddDays(30),
                demo, maya, arun);

            var design = CreateProject(
                "Internal Design System",
                "Consolidate components and tokens so every product team ships consistent UI.",
                "INT-556",
                demo,
                today.AddDays(-60),
                today.AddDays(-2),
                demo, maya, nethmi);
            design.Status = ProjectStatus.Completed;

            context.Projects.AddRange(website, mobile, campaign, design);

            AddTask(website, "Audit current landing pages", ProjectTaskStatus.Done, TaskPriority.High, today.AddDays(-14), 3, maya, demo);
            AddTask(website, "Write new homepage copy", ProjectTaskStatus.Done, TaskPriority.Medium, today.AddDays(-9), 2, arun, demo);
            AddTask(website, "Build responsive hero section", ProjectTaskStatus.InProgress, TaskPriority.High, today.AddDays(2), 5, demo, demo);
            AddTask(website, "QA across mobile breakpoints", ProjectTaskStatus.Todo, TaskPriority.Medium, today.AddDays(6), 3, nethmi, demo);
            AddTask(website, "Set up analytics events", ProjectTaskStatus.Review, TaskPriority.Low, today.AddDays(1), 2, arun, demo);

            AddTask(mobile, "Design biometric login flow", ProjectTaskStatus.Done, TaskPriority.Critical, today.AddDays(-6), 5, maya, demo);
            AddTask(mobile, "Integrate transfer API", ProjectTaskStatus.InProgress, TaskPriority.Critical, today.AddDays(-1), 8, arun, demo);
            AddTask(mobile, "Add spending insights chart", ProjectTaskStatus.InProgress, TaskPriority.High, today.AddDays(4), 5, demo, demo);
            AddTask(mobile, "Accessibility pass on forms", ProjectTaskStatus.Todo, TaskPriority.Medium, today.AddDays(9), 3, nethmi, demo);
            AddTask(mobile, "Regression test on Android", ProjectTaskStatus.Review, TaskPriority.High, today.AddDays(3), 3, demo, demo);

            AddTask(campaign, "Finalise campaign brief", ProjectTaskStatus.Done, TaskPriority.Medium, today.AddDays(-3), 2, maya, maya);
            AddTask(campaign, "Design email templates", ProjectTaskStatus.InProgress, TaskPriority.High, today.AddDays(5), 3, nethmi, maya);
            AddTask(campaign, "Book paid search budget", ProjectTaskStatus.Todo, TaskPriority.Medium, today.AddDays(8), 1, arun, maya);
            AddTask(campaign, "Schedule social posts", ProjectTaskStatus.Todo, TaskPriority.Low, today.AddDays(12), 2, maya, maya);

            AddTask(design, "Tokenise colors and spacing", ProjectTaskStatus.Done, TaskPriority.High, today.AddDays(-20), 5, demo, demo);
            AddTask(design, "Document button variants", ProjectTaskStatus.Done, TaskPriority.Medium, today.AddDays(-12), 2, arun, demo);
            AddTask(design, "Publish component library", ProjectTaskStatus.Review, TaskPriority.High, today.AddDays(-4), 5, maya, demo);

            await context.SaveChangesAsync();
        }

        private static Project CreateProject(
            string name,
            string description,
            string key,
            User owner,
            DateTime startDate,
            DateTime endDate,
            params User[] teamMembers)
        {
            var project = new Project
            {
                Name = name,
                Description = description,
                ProjectKey = key,
                OwnerId = owner.Id,
                Owner = owner,
                StartDate = startDate,
                EndDate = endDate,
            };

            foreach (var member in teamMembers)
                project.TeamMembers.Add(member);

            return project;
        }

        private static void AddTask(
            Project project,
            string title,
            ProjectTaskStatus status,
            TaskPriority priority,
            DateTime dueDate,
            int storyPoints,
            User assignee,
            User createdBy)
        {
            project.Tasks.Add(new ProjectTask
            {
                Title = title,
                Description = $"{title} for {project.Name}. Coordinate with the team before marking this ready.",
                Status = status,
                Priority = priority,
                DueDate = dueDate,
                StoryPoints = storyPoints,
                AssigneeId = assignee.Id,
                Assignee = assignee,
                CreatedById = createdBy.Id,
                CreatedBy = createdBy,
            });
        }
    }
}
