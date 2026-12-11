using AutoMapper;
using Microsoft.EntityFrameworkCore;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Application.Interfaces;
using ProjectManagement.Domain.Entities;
using ProjectManagement.Infrastructure.Data;

namespace ProjectManagement.Infrastructure.Services
{
    public class TaskService : ITaskService
    {
        private readonly ApplicationDbContext _context;
        private readonly IMapper _mapper;

        public TaskService(ApplicationDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        public async Task<IEnumerable<TaskDto>> GetTasksByProjectAsync(Guid projectId)
        {
            var tasks = await _context.ProjectTasks
                .Include(t => t.Project)
                .Include(t => t.Assignee)
                .Include(t => t.CreatedBy)
                .Where(t => t.ProjectId == projectId && !t.IsDeleted)
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();

            return _mapper.Map<IEnumerable<TaskDto>>(tasks);
        }

        public async Task<TaskDto?> GetTaskByIdAsync(Guid id)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .Include(t => t.Assignee)
                .Include(t => t.CreatedBy)
                .FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);

            if (task == null) return null;

            return _mapper.Map<TaskDto>(task);
        }

        public async Task<IEnumerable<TaskDto>> GetMyTasksAsync(Guid userId)
        {
            var tasks = await _context.ProjectTasks
                .Include(t => t.Project)
                .Include(t => t.Assignee)
                .Include(t => t.CreatedBy)
                .Where(t => t.AssigneeId == userId && !t.IsDeleted)
                .OrderBy(t => t.DueDate)
                .ThenByDescending(t => t.Priority)
                .ToListAsync();

            return _mapper.Map<IEnumerable<TaskDto>>(tasks);
        }

        public async Task<TaskDto> CreateTaskAsync(CreateTaskDto request, Guid createdById)
        {
            // Verify project exists
            var projectExists = await _context.Projects
                .AnyAsync(p => p.Id == request.ProjectId && !p.IsDeleted);

            if (!projectExists)
                throw new KeyNotFoundException($"Project with ID {request.ProjectId} not found");

            var task = new ProjectTask
            {
                Title = request.Title,
                Description = request.Description,
                Priority = Enum.TryParse<TaskPriority>(request.Priority, true, out var priority)
                    ? priority : TaskPriority.Medium,
                Status = ProjectTaskStatus.Todo,
                DueDate = request.DueDate,
                StoryPoints = request.StoryPoints,
                ProjectId = request.ProjectId,
                AssigneeId = request.AssigneeId,
                CreatedById = createdById
            };

            _context.ProjectTasks.Add(task);
            await _context.SaveChangesAsync();

            // Reload with relationships
            await _context.Entry(task).Reference(t => t.Project).LoadAsync();
            await _context.Entry(task).Reference(t => t.CreatedBy).LoadAsync();
            if (task.AssigneeId.HasValue)
                await _context.Entry(task).Reference(t => t.Assignee).LoadAsync();

            return _mapper.Map<TaskDto>(task);
        }

        public async Task<TaskDto> UpdateTaskAsync(Guid id, UpdateTaskDto request)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .Include(t => t.Assignee)
                .Include(t => t.CreatedBy)
                .FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);

            if (task == null)
                throw new KeyNotFoundException($"Task with ID {id} not found");

            if (!string.IsNullOrEmpty(request.Title))
                task.Title = request.Title;

            if (request.Description != null)
                task.Description = request.Description;

            if (!string.IsNullOrEmpty(request.Status) &&
                Enum.TryParse<ProjectTaskStatus>(request.Status, true, out var taskStatus))
            {
                task.Status = taskStatus;
            }

            if (!string.IsNullOrEmpty(request.Priority) &&
                Enum.TryParse<TaskPriority>(request.Priority, true, out var priority))
            {
                task.Priority = priority;
            }

            if (request.DueDate.HasValue)
                task.DueDate = request.DueDate;

            if (request.StoryPoints.HasValue)
                task.StoryPoints = request.StoryPoints;

            if (request.AssigneeId.HasValue)
                task.AssigneeId = request.AssigneeId;

            task.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return _mapper.Map<TaskDto>(task);
        }

        public async Task<TaskDto> UpdateTaskStatusAsync(Guid id, string status)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .Include(t => t.Assignee)
                .Include(t => t.CreatedBy)
                .FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);

            if (task == null)
                throw new KeyNotFoundException($"Task with ID {id} not found");

            if (!Enum.TryParse<ProjectTaskStatus>(status, true, out var taskStatus))
                throw new ArgumentException($"Invalid status: {status}");

            task.Status = taskStatus;
            task.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return _mapper.Map<TaskDto>(task);
        }

        public async Task<bool> DeleteTaskAsync(Guid id)
        {
            var task = await _context.ProjectTasks
                .FirstOrDefaultAsync(t => t.Id == id && !t.IsDeleted);

            if (task == null) return false;

            task.IsDeleted = true;
            task.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return true;
        }
    }
}