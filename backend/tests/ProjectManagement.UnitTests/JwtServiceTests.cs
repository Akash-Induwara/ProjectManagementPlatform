using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using FluentAssertions;
using Microsoft.Extensions.Configuration;
using ProjectManagement.Domain.Entities;
using ProjectManagement.Infrastructure.Services;

namespace ProjectManagement.UnitTests;

public class JwtServiceTests
{
    private const string SigningKey = "unit-test-key-that-is-at-least-32-characters-long";
    private const string OtherKey = "another-unit-test-key-that-is-also-32-characters";

    private static JwtService CreateService(string key = SigningKey)
    {
        var configuration = new ConfigurationBuilder()
            .AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Jwt:Key"] = key,
                ["Jwt:Issuer"] = "ProjectManagementAPI",
                ["Jwt:Audience"] = "ProjectManagementClient",
                ["Jwt:ExpiryInMinutes"] = "60"
            })
            .Build();

        return new JwtService(configuration);
    }

    private static User CreateUser() => new()
    {
        FirstName = "Maya",
        LastName = "Fernando",
        Email = "maya@example.com",
        Role = UserRole.ProjectManager
    };

    [Fact]
    public void GenerateToken_IncludesUserClaimsAndIssuer()
    {
        var user = CreateUser();

        var token = CreateService().GenerateToken(user);
        var parsed = new JwtSecurityTokenHandler().ReadJwtToken(token);

        parsed.Claims.Should().Contain(claim =>
            claim.Type == ClaimTypes.NameIdentifier && claim.Value == user.Id.ToString());
        parsed.Claims.Should().Contain(claim =>
            claim.Type == ClaimTypes.Email && claim.Value == user.Email);
        parsed.Claims.Should().Contain(claim =>
            claim.Type == ClaimTypes.GivenName && claim.Value == "Maya Fernando");
        parsed.Claims.Should().Contain(claim =>
            claim.Type == ClaimTypes.Role && claim.Value == nameof(UserRole.ProjectManager));

        parsed.Issuer.Should().Be("ProjectManagementAPI");
        parsed.Audiences.Should().Contain("ProjectManagementClient");
    }

    [Fact]
    public void ValidateToken_RejectsTokenSignedWithAnotherKey()
    {
        var token = CreateService(SigningKey).GenerateToken(CreateUser());

        CreateService(OtherKey).ValidateToken(token).Should().BeFalse();
    }

    [Fact]
    public void ValidateToken_AcceptsTokenFromTheSameKey()
    {
        var service = CreateService();
        var token = service.GenerateToken(CreateUser());

        service.ValidateToken(token).Should().BeTrue();
    }

    [Fact]
    public void GenerateRefreshToken_ReturnsUnique64ByteValues()
    {
        var service = CreateService();

        var first = service.GenerateRefreshToken();
        var second = service.GenerateRefreshToken();

        first.Should().NotBe(second);
        Convert.FromBase64String(first).Should().HaveCount(64);
        Convert.FromBase64String(second).Should().HaveCount(64);
    }
}
