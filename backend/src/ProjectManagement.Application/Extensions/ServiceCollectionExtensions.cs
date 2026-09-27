using Microsoft.Extensions.DependencyInjection;

namespace ProjectManagement.Application.Extensions
{
    public static class ServiceCollectionExtensions
    {
        public static IServiceCollection AddApplication(this IServiceCollection services)
        {
            // AuthService is registered in Infrastructure (needs DbContext)
            // Keep Application layer free of Infrastructure/EF dependencies

            // Register MediatR (optional - we'll add this later)
            // services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly()));

            return services;
        }
    }
}