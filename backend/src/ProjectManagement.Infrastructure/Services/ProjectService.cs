using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Application.Interfaces;
using ProjectManagement.Domain.Entities;
using ProjectManagement.Infrastructure.Data;

namespace ProjectManagement.Infrastructure.Services
{
    public class ProjectService : IProjectService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public ProjectService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<IEnumerable<ProjectDto>> GetAllProjectsAsync(Guid userId, bool isAdmin)
        {
            var query = _context.Projects
                .Include(p => p.Owner)
                .Include(p => p.Tasks)
                .Where(p => !p.IsDeleted);

            // Non-admins only see projects they own or are team members of
            if (!isAdmin)
            {
                query = query.Where(p =>
                    p.OwnerId == userId ||
                    p.TeamMembers.Any(tm => tm.Id == userId));
            }

            var projects = await query
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();

            return _mapper.Map<IEnumerable<ProjectDto>>(projects);
        }

        public async Task<ProjectDto?> GetProjectByIdAsync(Guid id)
        {
            var project = await _context.Projects
                .Include(p => p.Owner)
                .Include(p => p.Tasks)
                .Include(p => p.TeamMembers)
                .FirstOrDefaultAsync(p => p.Id == id && !p.IsDeleted);

            if (project == null) return null;

            return _mapper.Map<ProjectDto>(project);
        }

        public async Task<ProjectDto> CreateProjectAsync(CreateProjectDto request, Guid ownerId)
        {
            var project = new Project
            {
                Name = request.Name,
                Description = request.Description,
                StartDate = request.StartDate,
                EndDate = request.EndDate,
                OwnerId = ownerId,
                Status = ProjectStatus.Active,
                ProjectKey = GenerateProjectKey(request.Name)
            };

            // Add team members if provided
            if (request.TeamMemberIds.Any())
            {
                var teamMembers = await _context.Users
                    .Where(u => request.TeamMemberIds.Contains(u.Id))
                    .ToListAsync();

                foreach (var member in teamMembers)
                {
                    project.TeamMembers.Add(member);
                }
            }

            _context.Projects.Add(project);
            await _context.SaveChangesAsync();

            // Reload with relationships
            await _context.Entry(project).Reference(p => p.Owner).LoadAsync();
            await _context.Entry(project).Collection(p => p.Tasks).LoadAsync();

            return _mapper.Map<ProjectDto>(project);
        }

        public async Task<ProjectDto> UpdateProjectAsync(Guid id, UpdateProjectDto request)
        {
            var project = await _context.Projects
                .Include(p => p.Owner)
                .Include(p => p.Tasks)
                .Include(p => p.TeamMembers)
                .FirstOrDefaultAsync(p => p.Id == id && !p.IsDeleted);

            if (project == null)
                throw new KeyNotFoundException($"Project with ID {id} not found");

            // Update only provided fields
            if (!string.IsNullOrEmpty(request.Name))
                project.Name = request.Name;

            if (request.Description != null)
                project.Description = request.Description;

            if (request.StartDate.HasValue)
                project.StartDate = request.StartDate;

            if (request.EndDate.HasValue)
                project.EndDate = request.EndDate;

            if (!string.IsNullOrEmpty(request.Status) &&
                Enum.TryParse<ProjectStatus>(request.Status, true, out var status))
            {
                project.Status = status;
            }

            // Update team members if provided
            if (request.TeamMemberIds.Any())
            {
                project.TeamMembers.Clear();

                var teamMembers = await _context.Users
                    .Where(u => request.TeamMemberIds.Contains(u.Id))
                    .ToListAsync();

                foreach (var member in teamMembers)
                {
                    project.TeamMembers.Add(member);
                }
            }

            project.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return _mapper.Map<ProjectDto>(project);
        }

        public async Task<bool> DeleteProjectAsync(Guid id)
        {
            var project = await _context.Projects
                .FirstOrDefaultAsync(p => p.Id == id && !p.IsDeleted);

            if (project == null) return false;

            // Soft delete
            project.IsDeleted = true;
            project.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return true;
        }

        public async Task<IEnumerable<ProjectDto>> GetProjectsByUserAsync(Guid userId)
        {
            var projects = await _context.Projects
                .Include(p => p.Owner)
                .Include(p => p.Tasks)
                .Where(p => !p.IsDeleted &&
                    (p.OwnerId == userId || p.TeamMembers.Any(tm => tm.Id == userId)))
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync();

            return _mapper.Map<IEnumerable<ProjectDto>>(projects);
        }

        private static string GenerateProjectKey(string name)
        {
            // Generate a project key like "PRJ-ABC123"
            var prefix = new string(name.Where(char.IsLetter).Take(3).ToArray()).ToUpper();
            if (string.IsNullOrEmpty(prefix)) prefix = "PRJ";

            var random = new Random();
            var number = random.Next(100, 999);

            return $"{prefix}-{number}";
        }
    }
}