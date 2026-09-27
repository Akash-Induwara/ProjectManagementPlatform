using AutoMapper;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Domain.Entities;

namespace ProjectManagement.Application.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            // Map Domain Entities to DTOs
            CreateMap<User, UserDto>()
                .ForMember(dest => dest.Role, opt => opt.MapFrom(src => src.Role.ToString()));

            CreateMap<Project, ProjectDto>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.ToString()))
                .ForMember(dest => dest.TaskCount, opt => opt.MapFrom(src => src.Tasks.Count))
                .ForMember(dest => dest.CompletedTaskCount,
                    opt => opt.MapFrom(src => src.Tasks.Count(t => t.Status == ProjectTaskStatus.Done)));

            CreateMap<ProjectTask, TaskDto>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src => src.Status.ToString()))
                .ForMember(dest => dest.Priority, opt => opt.MapFrom(src => src.Priority.ToString()))
                .ForMember(dest => dest.ProjectName, opt => opt.MapFrom(src => src.Project.Name))
                .ForMember(dest => dest.ProjectId, opt => opt.MapFrom(src => src.ProjectId));

            // Map DTOs to Domain Entities (for Create/Update operations)
            CreateMap<CreateUserDto, User>();
            CreateMap<UpdateUserDto, User>();

            CreateMap<CreateProjectDto, Project>()
                .ForMember(dest => dest.Status, opt => opt.Ignore()) // Status will be set by business logic
                .ForMember(dest => dest.ProjectKey, opt => opt.Ignore()); // Will be generated

            CreateMap<UpdateProjectDto, Project>()
                .ForMember(dest => dest.Status, opt => opt.Ignore()); // Status updated separately

            CreateMap<CreateTaskDto, ProjectTask>()
                .ForMember(dest => dest.Status, opt => opt.Ignore()); // Defaults to Todo

            CreateMap<UpdateTaskDto, ProjectTask>()
                .ForMember(dest => dest.Status, opt => opt.Ignore()); // Status updated separately

            CreateMap<UpdateTaskStatusDto, ProjectTask>()
                .ForMember(dest => dest.Status, opt => opt.MapFrom(src =>
                    Enum.Parse<ProjectTaskStatus>(src.Status)));
        }
    }
}