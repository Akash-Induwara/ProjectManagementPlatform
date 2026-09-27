using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using ProjectManagement.Application.Interfaces;
using ProjectManagement.Infrastructure.Data;
using ProjectManagement.Infrastructure.Services;

namespace ProjectManagement.Infrastructure.Extensions
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddInfrastructure(
            this IServiceCollection services,
            IConfiguration configuration)
        {
            // Register DbContext
            var connectionString = configuration.GetConnectionString("DefaultConnection");
            services.AddDbContext<ApplicationDbContext>(options =>
                options.UseNpgsql(connectionString));

            // Register JWT Service
            services.AddScoped<IJwtService, JwtService>();
            // Register Auth Service (implementation lives in Infrastructure, interface in Application)
            services.AddScoped<IAuthService, AuthService>();
            // Register Project Service (implementation lives in Infrastructure, interface in Application)
            services.AddScoped<IProjectService, ProjectService>();
            // Register Task Service (implementation lives in Infrastructure, interface in Application)
            services.AddScoped<ITaskService, TaskService>();
            // Register Dashboard Service (implementation lives in Infrastructure, interface in Application)
            services.AddScoped<IDashboardService, DashboardService>();
            // Register User Service (implementation lives in Infrastructure, interface in Application)
            services.AddScoped<IUserService, UserService>();
            return services;
        }
    }
}