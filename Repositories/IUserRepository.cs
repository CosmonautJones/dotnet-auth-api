using AuthAPI.Models;

namespace AuthAPI.Repositories;

public interface IUserRepository
{
    Task<User?> GetByIdAsync(int id);
    Task<User?> GetByUsernameAsync(string username);
    Task<User?> GetByEmailAsync(string email);
    Task<User?> GetByUsernameOrEmailAsync(string usernameOrEmail);
    Task<User> CreateAsync(User user);
    Task<User> UpdateAsync(User user);
    Task DeleteAsync(int id);
    Task<bool> ExistsAsync(string username, string email);
    Task<IList<string>> GetUserRolesAsync(int userId);
    Task AddUserToRoleAsync(int userId, string roleName);
    Task RemoveUserFromRoleAsync(int userId, string roleName);
}