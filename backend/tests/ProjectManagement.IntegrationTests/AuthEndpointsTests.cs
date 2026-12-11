using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using FluentAssertions;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using ProjectManagement.Application.DTOs;
using ProjectManagement.Infrastructure.Data;

namespace ProjectManagement.IntegrationTests;

public class ApiFactory : WebApplicationFactory<Program>
{
    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureServices(services =>
        {
            var efRegistrations = services
                .Where(descriptor =>
                    descriptor.ServiceType == typeof(ApplicationDbContext) ||
                    descriptor.ServiceType == typeof(DbContextOptions<ApplicationDbContext>) ||
                    descriptor.ServiceType.FullName?.Contains("IDbContextOptionsConfiguration") == true)
                .ToList();

            foreach (var registration in efRegistrations)
                services.Remove(registration);

            services.AddDbContext<ApplicationDbContext>(options =>
                options.UseInMemoryDatabase("integration-tests"));
        });
    }
}

public class AuthEndpointsTests : IClassFixture<ApiFactory>
{
    private readonly ApiFactory _factory;

    public AuthEndpointsTests(ApiFactory factory)
    {
        _factory = factory;
    }

    private async Task<(HttpClient Client, AuthResponseDto Auth)> CreateSignedInClientAsync()
    {
        var client = _factory.CreateClient();
        var email = $"student-{Guid.NewGuid():N}@example.com";

        var response = await client.PostAsJsonAsync("/api/auth/register", new RegisterRequestDto
        {
            Email = email,
            FirstName = "Nimal",
            LastName = "Perera",
            Password = "Password123!"
        });

        var body = await response.Content.ReadAsStringAsync();
        response.StatusCode.Should().Be(HttpStatusCode.OK, body);

        var auth = await response.Content.ReadFromJsonAsync<AuthResponseDto>();
        auth.Should().NotBeNull();
        client.DefaultRequestHeaders.Authorization =
            new AuthenticationHeaderValue("Bearer", auth!.Token);

        return (client, auth);
    }

    [Fact]
    public async Task Register_ReturnsTokenAndUser()
    {
        var (_, auth) = await CreateSignedInClientAsync();

        auth.Token.Should().NotBeNullOrWhiteSpace();
        auth.User.FirstName.Should().Be("Nimal");
        auth.User.Role.Should().Be("TeamMember");
    }

    [Fact]
    public async Task Projects_WithoutToken_ReturnsUnauthorized()
    {
        var client = _factory.CreateClient();

        var response = await client.GetAsync("/api/projects");

        response.StatusCode.Should().Be(HttpStatusCode.Unauthorized);
    }

    [Fact]
    public async Task UpdateTask_ChangesStatus()
    {
        var (client, _) = await CreateSignedInClientAsync();

        var projectResponse = await client.PostAsJsonAsync("/api/projects", new CreateProjectDto
        {
            Name = "Integration test project",
            Description = "Created by an automated test",
            TeamMemberIds = []
        });
        projectResponse.StatusCode.Should().Be(HttpStatusCode.Created);
        var project = await projectResponse.Content.ReadFromJsonAsync<ProjectDto>();

        var taskResponse = await client.PostAsJsonAsync("/api/tasks", new CreateTaskDto
        {
            Title = "Write the integration test",
            Priority = "Medium",
            ProjectId = project!.Id
        });
        taskResponse.StatusCode.Should().Be(HttpStatusCode.Created);
        var task = await taskResponse.Content.ReadFromJsonAsync<TaskDto>();

        var updateResponse = await client.PutAsJsonAsync($"/api/tasks/{task!.Id}", new UpdateTaskDto
        {
            Status = "Done"
        });

        var body = await updateResponse.Content.ReadAsStringAsync();
        updateResponse.StatusCode.Should().Be(HttpStatusCode.OK, body);

        var updated = await updateResponse.Content.ReadFromJsonAsync<TaskDto>();
        updated!.Status.Should().Be("Done");
    }
}
