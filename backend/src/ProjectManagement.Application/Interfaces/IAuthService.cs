// backend/src/ProjectManagement.Application/Interfaces/IAuthService.cs
using ProjectManagement.Application.DTOs;

namespace ProjectManagement.Application.Interfaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto> RegisterAsync(RegisterRequestDto request);
        Task<AuthResponseDto> LoginAsync(LoginRequestDto request);
        Task<bool> EmailExistsAsync(string email);
    }
}